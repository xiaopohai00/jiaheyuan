"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Highlight, StickerBadge, TagPill, Tape } from "./Stickers";
import { AboutDoodle } from "./AboutDoodle";
import { Kicker } from "./ui";

/** 站长「今日状态」池：点击 badge 在几句话间循环。无后端，纯客户端彩蛋。 */
const VIBES = [
  "站长今天喝了第 3 杯咖啡 ☕",
  "在建《朋友们的小屋》v0.1",
  "刚认识了一位新朋友 ✨",
  "豆豆研究员 ☕",
  "在调试 CSS (again) 💻",
  "欢迎来交朋友 ✉️",
];

/** 拍立得便签内容：文案 + 颜色 */
const POSTITS = [
  { text: "建站冲动：某天失眠 🌙", color: "#ffdde7", rotate: -4, pos: "top-2 -left-10 md:-left-20" },
  { text: "欢迎来交朋友 ✉️", color: "#c7e3ff", rotate: 3, pos: "top-1/3 -right-8 md:-right-24" },
  { text: "本站暂不盈利 😇", color: "#d6f5e3", rotate: -2, pos: "-bottom-6 -right-6 md:-right-16" },
];

/** 关于我（client 边界 → motion / useState 可用） */
export function AboutBlock() {
  const [vibeIdx, setVibeIdx] = useState(0);

  return (
    <section
      id="about"
      className="snap-section relative flex flex-col items-center justify-center overflow-hidden px-6 py-28"
    >
      {/* 四角手绘涂鸦 + 纸飞机彩蛋 */}
      <AboutDoodle />

      {/* 顶部小标签 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mb-6"
      >
        <Kicker>关于这家小屋 🍃</Kicker>
      </motion.div>

      {/* 主卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.01 }}
        className="relative w-full max-w-lg"
      >
        <div className="relative rounded-sm border-2 border-sketch bg-paper-2 p-8 shadow-card">
          <Tape rotate={4} />
          <h2 className="font-display text-3xl md:text-4xl">
            这是什么<Highlight color="#ffdde7">地方</Highlight>？
          </h2>
          <p className="mt-3 text-ink-soft">
            我（站主）的个人主页。把一路上遇到的、觉得闪闪发光的朋友，手绘画下来、钉在这里。
            每个人都有故事、怪癖和社交账号，我把这些小心收藏 🍃
          </p>
          <p className="mt-3 text-ink-soft">
            想看管理员视角？
            <Link
              href="/admin"
              className="sketch-border mx-1 inline-block rounded-full bg-sticker-mint px-3 py-0.5 font-display text-base text-ink shadow-sticker transition-transform hover:-rotate-1"
            >
              进入后台 →
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <StickerBadge color="#fde68a" rotate={2}>
              Made with ☕
            </StickerBadge>
            <StickerBadge color="#d6f5e3" rotate={-4}>
              Next.js · Prisma
            </StickerBadge>
          </div>
        </div>

        {/* 散落贴在卡片外的拍立得便签 */}
        {POSTITS.map((p, i) => (
          <motion.div
            key={p.text}
            className={`absolute ${p.pos} hidden w-40 rounded-sm border-2 border-sketch p-3 shadow-card sm:block`}
            style={{ backgroundColor: p.color, transform: `rotate(${p.rotate}deg)` }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
            animate={{ y: [0, -6, 0] }}
            whileHover={{ scale: 1.06, rotate: 0, transition: { duration: 0.25 } }}
          >
            <Tape rotate={(i % 2 === 0 ? 1 : -1) * 5} />
            <p className="mt-1 font-display text-base text-ink">{p.text}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* 站长今日状态（点击彩蛋） */}
      <motion.div
        className="relative mt-10"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.35 }}
      >
        <motion.button
          type="button"
          onClick={() => setVibeIdx((v) => (v + 1) % VIBES.length)}
          className="group relative cursor-pointer rounded-full bg-sticker-sun px-5 py-2 font-display text-lg text-ink shadow-sticker outline-none transition-transform hover:-rotate-2 active:scale-95"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92, rotate: 6 }}
          aria-label="站长的今日小状态（点击换一句）"
        >
          <span
            key={vibeIdx}
            className="inline-block"
            style={{ display: "inline-block" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 8, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.35, ease: "backOut" }}
              className="inline-block"
            >
              {VIBES[vibeIdx]}
            </motion.span>
          </span>
        </motion.button>
        <span className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-display text-xs text-ink-soft/70 sm:block">
          👆 戳我看看站长在干嘛
        </span>
      </motion.div>

      {/* 把两个 badge 引出到卡片下的装饰性标签（呼应全站调性） */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {["纯手工", "无追踪", "长期更新"].map((t) => (
          <TagPill key={t} color="#fffaf0">{t}</TagPill>
        ))}
      </div>
    </section>
  );
}
