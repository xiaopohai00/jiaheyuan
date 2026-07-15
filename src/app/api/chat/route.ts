import { NextRequest } from "next/server";
import { searchNearbyEntertainment, poisToText, wgs84ToGcj02 } from "@/lib/amap";

/**
 * Agent 聊天接口。
 * 流程：前端带定位 → 服务端调高德 POI 搜附近娱乐 → 把真实 POI 数据喂给 DeepSeek
 * → DeepSeek 以朋友口吻推荐 → 流式（SSE）返回给前端。
 *
 * DeepSeek 兼容 OpenAI 格式：https://api.deepseek.com/v1/chat/completions
 */

const DEEPSEEK_BASE = "https://api.deepseek.com/v1";
const DEEPSEEK_KEY = process.env.DEEPSEEK_API_KEY;
const MODEL = "deepseek-chat";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

function buildSystemPrompt(poisText: string): string {
  return [
    "你是「朋友小站」里一个热情、接地气的本地朋友，擅长给人推荐附近好玩的。",
    "你的推荐必须基于下面这份真实的附近娱乐场所清单（来自高德地图实时数据），不要凭空编造店名。",
    "请用朋友聊天的口吻推荐 3–5 个，每个推荐写：名字 + 一两句好玩的理由（结合距离 / 评分 / 类型），语气轻松口语化，可以加 emoji。",
    "如果用户追问（比如「便宜点」「能带小孩吗」「今晚人多吗」），针对需求调整推荐，仍要基于真实清单。",
    "全程用中文回复。",
    "",
    "=== 附近真实娱乐场所清单 ===",
    poisText,
  ].join("\n");
}

export async function POST(req: NextRequest) {
  let body: { messages?: ChatMessage[]; location?: { lng: number; lat: number } };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "invalid body" }), { status: 400 });
  }

  const messages = body.messages ?? [];
  const location = body.location;

  // 有定位就搜附近 POI（WGS-84 → GCJ-02 转换后查得更准）
  let poisText = "（用户暂未共享位置，先凭常识聊聊，幽默地提醒对方先开定位 📍）";
  if (location?.lng != null && location?.lat != null) {
    const [gcjLng, gcjLat] = wgs84ToGcj02(location.lng, location.lat);
    const pois = await searchNearbyEntertainment(gcjLng, gcjLat);
    poisText = poisToText(pois);
  }

  // 构造 DeepSeek 消息：系统 prompt 在前，对话历史在后
  const deepseekMessages: { role: string; content: string }[] = [
    { role: "system", content: buildSystemPrompt(poisText) },
    // 仅保留最近 6 轮避免超长
    ...messages.slice(-12).map((m) => ({ role: m.role, content: m.content })),
  ];

  if (!DEEPSEEK_KEY) {
    return new Response(
      JSON.stringify({ error: "deepseek_key_missing", detail: "DEEPSEEK_API_KEY 未配置" }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  // 流式请求 DeepSeek
  let dsRes: Response;
  try {
    dsRes = await fetch(`${DEEPSEEK_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: deepseekMessages,
        stream: true,
        temperature: 0.85,
        max_tokens: 1000,
      }),
    });
  } catch (e) {
    return new Response(
      JSON.stringify({ error: "deepseek_request_failed", detail: String(e) }),
      { status: 502, headers: { "Content-Type": "application/json" } },
    );
  }

  if (!dsRes.ok || !dsRes.body) {
    const detail = await dsRes.text().catch(() => "");
    return new Response(JSON.stringify({ error: "deepseek_error", status: dsRes.status, detail }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 把 DeepSeek 的 SSE 流透传给前端（仅保留 delta content，便于前端拼字符串）
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const reader = dsRes.body!.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() || "";
          for (const raw of lines) {
            const line = raw.trim();
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const delta = parsed.choices?.[0]?.delta?.content;
              if (delta) controller.enqueue(encoder.encode(delta));
            } catch {
              // 忽略解析失败的行
            }
          }
        }
      } catch (e) {
        controller.error(e);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, transform=no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
