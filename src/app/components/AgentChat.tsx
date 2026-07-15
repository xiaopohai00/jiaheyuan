"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

const QUICK_REPLIES = [
  { t: "附近有啥好玩的 🎯", e: "🎯" },
  { t: "适合约会的 💑", e: "💑" },
  { t: "便宜点的 💰", e: "💰" },
];

export function AgentChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<{ lng: number; lat: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<
    "idle" | "locating" | "ok" | "denied" | "error"
  >("idle");
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragOffset = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 拖拽：按下时记录偏移，move/up 挂 window 才跟手
  const onPointerDown = (e: React.PointerEvent) => {
    if (window.innerWidth < 640) return; // 手机屏不拖，全屏模式
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => {
      const x = Math.max(0, Math.min(window.innerWidth - 300, e.clientX - dragOffset.current.x));
      const y = Math.max(0, Math.min(window.innerHeight - 120, e.clientY - dragOffset.current.y));
      setPosition({ x, y });
    };
    const up = () => setDragging(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      return;
    }
    setLocationStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lng: pos.coords.longitude, lat: pos.coords.latitude });
        setLocationStatus("ok");
      },
      () => setLocationStatus("denied"),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: ChatMessage = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    if (!location) requestLocation();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, location }),
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => "");
        setMessages((m) => [
          ...m,
          { role: "assistant", content: `服务暂时出了点问题：${errText || res.status}` },
        ]);
        setLoading(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      let buf = "";
      setMessages((m) => [...m, { role: "assistant", content: "" }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        acc += buf;
        buf = "";
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch (e) {
      setMessages((m) => [...m, { role: "assistant", content: `网络异常：${String(e)}` }]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      {/* —— 右下角悬浮按钮 —— */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1, rotate: -6 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setOpen(true)}
            className="group fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border-[3px] border-sketch bg-sticker-sun pl-4 pr-3 py-2.5 shadow-[3px_4px_0_0_rgba(43,33,24,0.85)]"
            aria-label="打开附近娱乐推荐"
          >
            <span className="text-2xl">🤔</span>
            <span className="font-display text-sm text-ink">该干啥</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* —— 对话面板（可拖拽悬浮窗） —— */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            style={
              position
                ? { left: position.x, top: position.y, right: "auto", bottom: "auto" }
                : undefined
            }
            className={[
              "z-50 flex h-[80vh] max-h-[42rem] w-[28rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border-[3px] border-sketch bg-paper shadow-card",
              position ? "fixed" : "fixed bottom-4 right-4 sm:right-6 inset-x-4 sm:inset-x-auto mx-auto sm:mx-0 w-full max-w-2xl sm:w-[28rem]",
            ].join(" ")}
          >
            {/* 顶部条 —— 拖拽手柄 */}
            <header
              onPointerDown={onPointerDown}
              className={[
                "relative flex items-center gap-3 border-b-[3px] border-sketch bg-sticker-sun px-5 py-3 select-none",
                dragging ? "cursor-grabbing" : "cursor-grab",
              ].join(" ")}
            >
              <span className="text-2xl">🤔</span>
              <div className="flex-1">
                <div className="font-display text-lg leading-none">该干啥</div>
                <div className="mt-0.5 text-xs text-ink/60">
                  {locationStatus === "ok"
                    ? "📍 已定位 · 推荐基于高德实时数据"
                    : locationStatus === "locating"
                      ? "定位中…"
                      : locationStatus === "denied"
                        ? "定位被拒绝 · 推荐可能不准"
                        : "拖拽移动 · 开定位更精准 📍"}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="pointer-events-auto rounded-full border-2 border-sketch bg-sticker-pink px-2.5 py-0.5 font-display text-sm leading-none transition-transform hover:rotate-6"
                aria-label="关闭"
              >
                ✕
              </button>
            </header>

            {/* 消息区 */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4 min-h-0 bg-paper-texture">
              {messages.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-2xl text-ink">来！告诉我你想玩啥 🎉</p>
                  <p className="mt-2 text-sm text-ink/55">开启定位，基于附近真实场所推荐</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {QUICK_REPLIES.map((q) => (
                      <button
                        key={q.t}
                        type="button"
                        onClick={() => send(q.t)}
                        className="rounded-full border-2 border-sketch bg-paper-2 px-4 py-1.5 font-display text-sm text-ink-soft transition-transform hover:-rotate-2 hover:bg-sticker-lilac"
                      >
                        {q.t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={[
                      "max-w-[80%] rounded-3xl px-4 py-2.5 font-display text-sm leading-relaxed",
                      m.role === "user"
                        ? "rounded-br-sm bg-sticker-mint"
                        : "rounded-bl-sm border-2 border-sketch bg-paper-2",
                    ].join(" ")}
                  >
                    {m.content}
                    {loading && i === messages.length - 1 && m.role === "assistant" && (
                      <span className="ml-1 inline-block animate-pulse text-ink/60">▍</span>
                    )}
                  </div>
                </div>
              ))}

              {loading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex justify-start">
                  <div className="rounded-3xl rounded-bl-sm border-2 border-sketch bg-paper-2 px-4 py-2.5 font-display text-sm text-ink/60">
                    正在查附近…
                  </div>
                </div>
              )}
            </div>

            {/* 输入区 */}
            <form onSubmit={onSubmit} className="border-t-[3px] border-sketch bg-paper-2 p-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={requestLocation}
                  title="重新定位"
                  className={[
                    "shrink-0 rounded-full border-2 border-sketch px-2.5 py-1.5 text-sm transition-transform hover:-rotate-6",
                    locationStatus === "ok" ? "bg-sticker-mint" : "bg-sticker-sun",
                  ].join(" ")}
                >
                  📍
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="问附近娱乐 / 约会 / 便宜点…"
                  className="sketch-input min-w-0 flex-1 py-2 text-sm"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="shrink-0 rounded-full border-2 border-sketch bg-sticker-lilac px-4 py-1.5 font-display text-sm transition-transform hover:-rotate-2 disabled:opacity-50"
                >
                  发送
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
