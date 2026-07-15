"use client";

import { motion } from "framer-motion";

/**
 * 真实手机外框包裹抖音主页截图。
 * 外形是仿真手机（边框 / 刘海 / 侧键 / 底部指示条），屏幕内显示真实截图；
 * 点击整台手机在新标签页打开真实抖音链接。
 * 没填截图时显示占位（虚线 + 提示）。
 */
export function DouyinPhoneCard({
  url,
  image,
  nickname,
}: {
  /** 抖音个人主页完整链接，点击跳转 */
  url: string;
  /** 抖音主页的真实截图 URL（留空则显示占位） */
  image: string | null;
  nickname: string;
}) {
  const trimmedUrl = url.trim();
  const hasImage = !!image?.trim();
  const hasUrl = !!trimmedUrl;

  return (
    <motion.a
      href={hasUrl ? trimmedUrl : undefined}
      target={hasUrl ? "_blank" : undefined}
      rel={hasUrl ? "noopener noreferrer" : undefined}
      aria-disabled={!hasUrl}
      className={[
        "group relative block w-44 shrink-0 outline-none",
        hasUrl ? "cursor-pointer" : "cursor-default",
      ].join(" ")}
      initial={{ opacity: 0, y: 30, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: -3 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      whileHover={hasUrl ? { scale: 1.05, rotate: 0, transition: { duration: 0.25 } } : undefined}
    >
      {/* 手机外框 */}
      <span className="block rounded-[2.4rem] border-[3px] border-sketch bg-ink p-[7px] shadow-card transition-shadow group-hover:shadow-[4px_5px_0_0_rgba(43,33,24,0.9)]">
        {/* 刘海 / 听筒 + 前摄 */}
        <span className="relative block">
          <span className="absolute left-1/2 top-1.5 z-10 flex -translate-x-1/2 items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ink/70" />
            <span className="h-1 w-10 rounded-full bg-ink/50" />
          </span>
          {/* 屏幕 */}
          <span className="block aspect-[9/16] w-full overflow-hidden rounded-[1.7rem] bg-paper-2">
            {hasImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image!.trim()}
                alt={`${nickname} 的抖音主页截图`}
                loading="lazy"
                className="block h-full w-full object-cover"
              />
            ) : (
              /* 没填截图：虚线占位 */
              <span className="flex h-full w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-sketch/40 bg-paper-2/70 px-3 text-center">
                <svg width="32" height="44" viewBox="0 0 32 44" fill="none" aria-hidden>
                  <rect x="1" y="1" width="30" height="42" rx="6" stroke="#8a7f71" strokeWidth="2" strokeDasharray="4 4" />
                  <rect x="10" y="3" width="12" height="2" rx="1" fill="#8a7f71" />
                  <path d="M12 40 h8" stroke="#8a7f71" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="font-display text-[0.6rem] leading-tight text-ink/45">
                  待上传<br />主页截图
                </span>
              </span>
            )}
          </span>
        </span>

        {/* 底部 Home 指示条 */}
        <span className="flex justify-center py-1.5">
          <span className="h-1 w-10 rounded-full bg-ink/40" />
        </span>

        {/* 侧边按钮（音量 + 电源） */}
        <span className="absolute -left-[9px] top-20 h-8 w-[3px] rounded-l bg-ink/80" />
        <span className="absolute -left-[9px] top-32 h-12 w-[3px] rounded-l bg-ink/80" />
        <span className="absolute -right-[9px] top-28 h-12 w-[3px] rounded-r bg-ink/80" />
      </span>

      {/* 手机下方说明 */}
      <span className="mt-2 block text-center font-display text-xs text-ink/60 group-hover:text-ink">
        {hasUrl ? "抖音主页 · 点击跳转" : "待填抖音链接"}
      </span>
    </motion.a>
  );
}
