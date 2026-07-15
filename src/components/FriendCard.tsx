"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Friend } from "@/lib/db";
import { Avatar, cn, jitter } from "./ui";
import { TagPill, Tape } from "./Stickers";

const TAG_COLORS = ["#ffdde7", "#d6f5e3", "#fde68a", "#c7e3ff", "#e3d4ff"];

/** 朋友拍立得/Post-it 风格卡片（可点击 → 进入个人主页） */
export function FriendCard({
  friend,
  index,
}: {
  friend: Friend;
  index: number;
}) {
  const tilt = jitter(friend.slug, 2.2);
  const tapeRotate = jitter(friend.slug + "tape", 6);

  const inner = (
    <>
      <Tape rotate={tapeRotate} />

      {/* 头像 + 名字 + tagline */}
      <header className="flex items-center gap-3">
        <Avatar
          name={friend.nickname}
          accent={offset(friend.accent, 18)}
          avatarUrl={friend.avatarUrl}
          size={58}
        />
        <div className="min-w-0">
          <h3 className="truncate font-display text-2xl leading-none">
            {friend.nickname}
          </h3>
          <p
            className="mt-1 text-sm leading-snug"
            style={{ color: contrastSoft(friend.accent) }}
          >
            {taglineWrap(friend.tagline)}
          </p>
        </div>
      </header>

      {/* 性格标签 */}
      {friend.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {friend.tags.map((t, i) => (
            <motion.span
              key={t}
              whileHover={{ scale: 1.06, rotate: 0, boxShadow: "2px 3px 0 0 rgba(43,33,24,0.5)", transition: { duration: 0.2 } }}
            >
              <TagPill color={TAG_COLORS[i % TAG_COLORS.length]}>
                {t}
              </TagPill>
            </motion.span>
          ))}
        </div>
      )}

      {/* 卡片底部提示 */}
      <motion.div
        className="group mt-5 flex items-center justify-between font-display text-sm"
        style={{ color: contrastSoft(friend.accent) }}
        whileHover={{ color: "#2b2118", transition: { duration: 0.2 } }}
      >
        <span className="underline-offset-2 group-hover:underline">查看完整资料 →</span>
        <span className="text-ink-soft/60">点击任意处</span>
      </motion.div>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: tilt - 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      whileHover={{ scale: 1.03, rotate: 0, transition: { duration: 0.25 } }}
      style={{ width: 300 }}
    >
      <Link
        href={`/friends/${friend.slug}`}
        className={cn(
          "block sketch-border relative shrink-0 rounded-sm p-5 pb-6 shadow-card",
          "transition-shadow hover:shadow-[4px_5px_0_0_rgba(43,33,24,0.9)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        )}
        style={{ backgroundColor: friend.accent }}
      >
        {inner}
      </Link>
    </motion.div>
  );
}

/* ---------- 子工具 ---------- */

function taglineWrap(s: string): string {
  return s;
}

function offset(hex: string, delta: number): string {
  const h = hex.replace("#", "");
  const r = clamp(parseInt(h.slice(0, 2), 16) + delta);
  const g = clamp(parseInt(h.slice(2, 4), 16) + delta);
  const b = clamp(parseInt(h.slice(4, 6), 16) + delta);
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}
function clamp(n: number) {
  return Math.max(0, Math.min(255, n));
}

function contrastSoft(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 150 ? "rgba(43,33,24,0.62)" : "rgba(43,33,24,0.55)";
}
