"use client";

import { motion } from "framer-motion";
import { HeroDoodle } from "./HeroDoodle";
import { Kicker } from "./ui";
import { ScrollHint, StickerBadge, Tape } from "./Stickers";
import type { ReactNode } from "react";

/** Hero 第一屏（client 边界 → motion 可用） */
export function HeroBlock({ intro }: { intro?: ReactNode }) {
  return (
    <section
      id="home"
      className="snap-section relative flex flex-col items-center justify-center overflow-hidden px-6 py-28"
    >
      <HeroDoodle />

      {/* 散落便签：填补左右空白，呼应剪贴簿风格 */}
      <motion.div
        className="pointer-events-none absolute left-2 top-24 hidden w-36 sm:block md:left-6"
        initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
        viewport={{ once: true }}
        transition={{ delay: 1.0, duration: 0.55, ease: "easeOut" }}
        animate={{ y: [0, -6, 0] }}
      >
        <Tape rotate={6} />
        <div className="relative -mt-3 rounded-sm border-2 border-sketch bg-sticker-sun px-3 py-3 shadow-card">
          <p className="font-display text-base leading-snug text-ink">
            这里住着<br />闪闪发亮的<br />朋友们 ✨
          </p>
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute right-2 bottom-28 hidden w-32 sm:block md:right-8"
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 5 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, duration: 0.55, ease: "easeOut" }}
        animate={{ y: [0, -5, 0] }}
      >
        <Tape rotate={-4} />
        <div className="relative -mt-3 rounded-sm border-2 border-sketch bg-sticker-lilac px-3 py-3 shadow-card">
          <p className="font-display text-base leading-snug text-ink">
            手绘 · 无盈利<br />交朋友来 ✉️
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Kicker>欢迎来到 🌿</Kicker>
      </motion.div>

      <h1 className="relative mt-4 font-display text-[16vw] leading-[0.9] md:text-[10rem]">
        <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.6, duration: 0.7 }} className="block">
          朋友们的小屋
        </motion.span>
      </h1>

      {intro ? (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          {intro}
        </motion.div>
      ) : null}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.1, duration: 0.5 }}
        whileHover={{ scale: 1.06, rotate: -2, transition: { duration: 0.25 } }}
        className="mt-8"
      >
        <div className="bobble">
          <StickerBadge color="#d6f5e3" rotate={3}>
            朋友们的小屋 · since 2026 🏡
          </StickerBadge>
        </div>
      </motion.div>

      <ScrollHint />
    </section>
  );
}
