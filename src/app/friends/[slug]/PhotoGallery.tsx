"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * 朋友资料页的照片墙：瀑布流式网格 + 点击放大 Lightbox。
 * 每张图用 hash 做轻微固定旋转，模拟拍立得/手写贴纸上墙的剪贴簿感。
 */
export function PhotoGallery({ photos }: { photos: string[] }) {
  const [active, setActive] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const close = () => setActive(null);
  const go = (dir: number) =>
    setActive((cur) =>
      cur === null ? null : (cur + dir + photos.length) % photos.length
    );

  return (
    <>
      <div className="columns-2 gap-4 sm:columns-3">
        {photos.map((src, i) => (
          <Figure key={src} src={src} index={i} onOpen={() => setActive(i)} />
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-paper-2/90 font-display text-lg text-ink shadow-sticker"
              aria-label="关闭"
            >
              ✕
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className="absolute left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-paper-2/90 font-display text-lg text-ink shadow-sticker"
                  aria-label="上一张"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className="absolute right-4 top-auto z-10 mt-0 flex h-10 w-10 items-center justify-center rounded-full bg-paper-2/90 font-display text-lg text-ink shadow-sticker max-[640px]:top-20 max-[640px]:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2"
                  aria-label="下一张"
                >
                  ›
                </button>
              </>
            )}

            <motion.img
              key={active}
              src={photos[active]}
              alt={`照片 ${active + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-sm border-[3px] border-sketch object-contain shadow-card"
              initial={{ opacity: 0, scale: 0.92, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: jitter(("photo" + photos[active].length) + active, 1.6) }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              style={{ transform: undefined }}
            />

            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-paper-2/90 px-3 py-1 font-display text-sm text-ink-soft shadow-sticker">
              {active + 1} / {photos.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** 单张拍立得式照片：点击打开，轻微固定旋转 */
function Figure({ src, index, onOpen }: { src: string; index: number; onOpen: () => void }) {
  const rot = jitter(("img" + src.length) + index, 2.4);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      className="group mb-4 block w-full break-inside-avoid"
      initial={{ opacity: 0, y: 30, rotate: rot - 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: rot }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: (index % 3) * 0.08 }}
      whileHover={{ scale: 1.04, rotate: 0, transition: { duration: 0.25 } }}
    >
      <span className="block rounded-sm border-[3px] border-sketch bg-paper-2 p-2 shadow-card transition-shadow group-hover:shadow-[4px_5px_0_0_rgba(43,33,24,0.9)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`照片 ${index + 1}`}
          loading="lazy"
          className="block h-auto w-full rounded-[2px] object-cover"
        />
      </span>
    </motion.button>
  );
}

/** 基于字符串的稳定轻微旋转 (-range ~ +range)，避免 SSR 水合 mismatch */
function jitter(seed: string, range = 2): number {
  const n = [...seed].reduce((a, c) => a * 131 + c.charCodeAt(0), 7);
  return (((n % 100) / 100) * range * 2 - range);
}
