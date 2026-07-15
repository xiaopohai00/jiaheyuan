"use client";

import { motion } from "framer-motion";
import { RoughNotation } from "react-rough-notation";

/** 上下滑动的"滚动提示"箭头（小狗追尾巴风格） */
export function ScrollHint() {
  return (
    <motion.button
      type="button"
      aria-label="向下滚动"
      onClick={() => (window as any).__lenis?.scrollTo("#friends", { offset: -72 })}
      className="bobble absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full px-4 py-2 font-display text-sm text-ink-soft hover:text-ink"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
    >
      <span>向下滑 · 遇见朋友们</span>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </motion.button>
  );
}

/** Highlight（用 rough-notation 实现手绘荧光笔效果） */
export function Highlight({
  color = "#fde68a",
  children,
  className,
}: {
  color?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span style={{ display: "inline-block" }}>
      <RoughNotation
        type="highlight"
        color={color}
        show
        animate
        animationDuration={600}
        strokeWidth={2}
        padding={[4, 6]}
      >
        {children}
      </RoughNotation>
    </span>
  );
}

/** Underline（手绘下划线） */
export function Underline({
  color = "#2b2118",
  children,
}: {
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <RoughNotation
      type="underline"
      color={color}
      show
      animate
      animationDuration={700}
      strokeWidth={2.5}
      padding={[2, 4]}
    >
      {children}
    </RoughNotation>
  );
}

/** Box（手绘方框） */
export function SketchBox({
  color = "#2b2118",
  children,
}: {
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <RoughNotation
      type="box"
      color={color}
      show
      animate
      animationDuration={700}
      strokeWidth={2}
      padding={[6, 8]}
      multiline
    >
      {children}
    </RoughNotation>
  );
}

/** 一个大号 badge 用于 "第 X 个朋友" 那种数字气泡 */
export function StickerBadge({
  children,
  color = "#ffdde7",
  rotate = -6,
}: {
  children: React.ReactNode;
  color?: string;
  rotate?: number;
}) {
  return (
    <span
      className="inline-block rounded-2xl px-4 py-1.5 font-display text-2xl shadow-sticker"
      style={{ backgroundColor: color, transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/** 卡片内的小标签 pill */
export function TagPill({
  children,
  color,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  // 基于标签文字算稳定 hash → 每张卡片弧度一致，避免 SSR 水合 mismatch
  const seed = String(children);
  const rot = [...seed].reduce((a, c) => a * 131 + c.charCodeAt(0), 7) % 7 - 3;
  return (
    <span
      className="inline-block rounded-full border-2 border-sketch px-2.5 py-0.5 font-display text-sm leading-snug"
      style={{ backgroundColor: color ?? "#fffaf0", transform: `rotate(${rot}deg)` }}
    >
      {children}
    </span>
  );
}

/** 胶带装饰（模拟一截黄色胶带把卡片钉在墙上） */
export function Tape({ rotate = -3 }: { rotate?: number }) {
  return (
    <span
      className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2"
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden
    />
  );
}
