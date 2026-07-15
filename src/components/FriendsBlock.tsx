"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Friend } from "@/lib/db";
import { FriendCard } from "./FriendCard";
import { Highlight, StickerBadge, SketchBox, Underline } from "./Stickers";

/** 朋友画廊（client 边界 → motion 可用） */
export function FriendsBlock({ friends }: { friends: Friend[] }) {
  return (
    <section
      id="friends"
      className="snap-section relative flex flex-col items-center justify-center overflow-visible px-6 py-28"
    >
      <div className="mb-10 flex items-end gap-3 text-center">
        <StickerBadge color="#b7e4c7" rotate={-8}>
          {friends.length} 位
        </StickerBadge>
        <h2 className="font-display text-4xl md:text-6xl">
          我的<Highlight color="#fde68a">神仙</Highlight><Underline>朋友们</Underline>
        </h2>
      </div>

      {friends.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center gap-6 text-center"
        >
          <StickerBadge color="#d6f5e3" rotate={-4}>
            还没有朋友，去添加第一位 🎒
          </StickerBadge>
          <SketchBox>
            <p className="font-display text-lg text-ink-soft">
              朋友们的小屋还空着呢，<br />快去邀请第一位住客吧 🍃
            </p>
          </SketchBox>
          <Link
            href="/admin/friends/new"
            className="sketch-border inline-block rounded-full bg-sticker-mint px-5 py-2 font-display text-base text-ink shadow-sticker transition-transform hover:-rotate-1 hover:shadow-[3px_4px_0_0_rgba(43,33,24,0.85)]"
          >
            添加朋友 →
          </Link>
        </motion.div>
      ) : (
        <div className="relative w-full">
          <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-8 gap-y-12 md:flex-nowrap md:justify-start md:overflow-x-auto md:px-6 md:pb-6">
            {friends.map((f, i) => (
              <FriendCard key={f.id} friend={f} index={i} />
            ))}
          </div>
          <motion.div
            className="mt-6 text-center font-display text-sm text-ink-soft md:hidden"
            animate={{ x: [0, 6, 0, -6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Highlight color="#c7e3ff">← 左右滑看更多朋友 →</Highlight>
          </motion.div>
        </div>
      )}

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05, rotate: [-1, 1, 0], transition: { duration: 0.3 } }}
        whileTap={{ scale: 0.92, transition: { duration: 0.08 } }}
        className="bobble mt-12 flex items-center gap-2 rounded-full border-2 border-sketch px-5 py-2 font-display text-sm text-ink-soft shadow-sticker transition-colors hover:bg-sticker-sun"
      >
        关于我 ↓
      </motion.a>
    </section>
  );
}
