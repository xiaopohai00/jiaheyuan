"use client";

import type { ReactNode } from "react";
import clsx from "clsx";

/** 站点配色集：给卡片 / 贴纸 / 胶带使用 */
export const PALETTE = [
  "#ffdde7",
  "#d6f5e3",
  "#fde68a",
  "#c7e3ff",
  "#e3d4ff",
  "#ffd6a5",
  "#b7e4c7",
] as const;

export function pickAccent(seed: string): string {
  const n = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0);
  return PALETTE[n % PALETTE.length];
}

/** 轻微的固定随机旋转 (-2 ~ +2 deg)，让每张卡片都有手工感 */
export function jitter(seed: string, range = 2): number {
  const n = [...seed].reduce((a, c) => a * 131 + c.charCodeAt(0), 7);
  return ((n % 100) / 100) * range * 2 - range;
}

export function cn(...args: (string | false | null | undefined)[]) {
  return clsx(...args);
}

/** 头像：有图出图，没图退化到首字母 */
export function Avatar({
  name,
  accent,
  avatarUrl,
  size = 64,
  className,
}: {
  name: string;
  accent: string;
  avatarUrl?: string | null;
  size?: number;
  className?: string;
}) {
  const initial = [...name][0] ?? "?";
  const imgErrKey = `imgerr-${name}-${size}`;
  return (
    <div
      className={cn(
        "sketch-border relative flex shrink-0 items-center justify-center overflow-hidden font-display text-[170%] leading-none",
        className
      )}
      style={{
        width: size,
        height: size,
        backgroundColor: accent,
        transform: `rotate(${jitter(avatarUrl ?? name, 1.2)}deg)`,
      }}
    >
      {avatarUrl ? (
        // eslint-disable-next-line
        <img
          src={avatarUrl}
          alt={name}
          loading="lazy"
          onError={(e) => {
            // 图片加载失败：退到首字母，IMG 隐藏
            (e.currentTarget as HTMLImageElement).style.display = "none";
            const sib = e.currentTarget.nextElementSibling as HTMLElement | null;
            if (sib) sib.style.display = "flex";
          }}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ display: "block" }}
        />
      ) : null}
      {/* 首字母兜底：有图时隐藏，图失败或无图时显示 */}
      <span
        style={{
          color: contrastText(accent),
          display: avatarUrl ? "none" : "flex",
        }}
        className="absolute inset-0 items-center justify-center"
      >
        {initial}
      </span>
    </div>
  );
}

/** 根据背景色选深色/浅色文字 */
function contrastText(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 140 ? "#2b2118" : "#fdf6e3";
}

/** § 标题装饰包裹（微文案用） */
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block -rotate-2 rounded-full bg-sticker-sun px-3 py-1 font-display text-sm text-ink-soft shadow-sticker">
      {children}
    </span>
  );
}
