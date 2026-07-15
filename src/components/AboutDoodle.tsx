"use client";

import { motion } from "framer-motion";

/**
 * 「关于我」区块的四角手绘涂鸦点缀。
 * 与 src/components/HeroDoodle.tsx 同风格：#2b2118 手绘描边 + 站点调色板填色 +
 * framer-motion 慢速永续浮动。右下角纸飞机是可点彩蛋（飞回 #home），所以单独处理。
 */
export function AboutDoodle() {
  return (
    <>
      {/* 静态插画层（pointer-events-none，不可点） */}
      <svg
        aria-hidden
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* ---------- 左上：小盆栽 ---------- */}
        <motion.g
          style={{ transformOrigin: "120px 120px" }}
          animate={{ y: [0, -8, 0], rotate: [-2, 1, -2] }}
          transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity }}
        >
          {/* 花盆 */}
          <path
            d="M80 180 L 95 130 L 145 130 L 160 180 Z"
            fill="#ffd6a5"
            stroke="#2b2118"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="86" y="122" width="68" height="12" rx="3" fill="#ffe8c9" stroke="#2b2118" strokeWidth="2" />
          {/* 叶子们 */}
          <motion.path
            d="M118 130 Q 108 95, 122 78 Q 136 95, 118 130 Z"
            fill="#d6f5e3"
            stroke="#2b2118"
            strokeWidth="2.2"
            strokeLinejoin="round"
            style={{ transformOrigin: "120px 100px" }}
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
          />
          <motion.path
            d="M118 125 Q 138 92, 148 100 Q 142 118, 118 125 Z"
            fill="#b7e4c7"
            stroke="#2b2118"
            strokeWidth="2.2"
            strokeLinejoin="round"
            style={{ transformOrigin: "138px 108px" }}
            animate={{ rotate: [2, -3, 2] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
          />
          <motion.path
            d="M120 128 Q 92 100, 86 112 Q 98 124, 120 128 Z"
            fill="#d6f5e3"
            stroke="#2b2118"
            strokeWidth="2.2"
            strokeLinejoin="round"
            style={{ transformOrigin: "100px 116px" }}
            animate={{ rotate: [-2, 3, -2] }}
            transition={{ duration: 3.8, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.g>

        {/* ---------- 右上：咖啡杯 + 蒸汽 ---------- */}
        <motion.g
          style={{ transformOrigin: "860px 120px" }}
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity, delay: 0.5 }}
        >
          <rect x="820" y="120" width="60" height="60" rx="6" fill="#fffaf0" stroke="#2b2118" strokeWidth="2.4" />
          <path d="M880 132 Q 902 150, 880 170" fill="none" stroke="#2b2118" strokeWidth="2.4" strokeLinecap="round" />
          {/* 杯底 */}
          <rect x="824" y="176" width="52" height="6" rx="2" fill="#ffe8c9" stroke="#2b2118" strokeWidth="2" />
          {/* 蒸汽（弯弯） */}
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M${838 + i * 12} 118 Q ${844 + i * 12} 104, ${838 + i * 12} 92`}
              fill="none"
              stroke="#8a7f71"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={{ opacity: 0.3, y: 4 }}
              animate={{ opacity: [0.3, 0.7, 0.3], y: [4, -4, 4] }}
              transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
        </motion.g>

        {/* ---------- 左下：一串猫爪印 ---------- */}
        <motion.g
          style={{ transformOrigin: "140px 470px" }}
          animate={{ y: [0, -6, 0], x: [0, 3, 0] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: 1 }}
        >
          {/* 走路虚线 */}
          <path
            d="M80 500 Q 140 460, 200 485 Q 260 505, 290 470"
            fill="none"
            stroke="#cdd0c7"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          {/* 三个小爪 */}
          {[0, 1, 2].map((i) => {
            const cx = [120, 185, 255][i];
            const cy = [488, 478, 475][i];
            const r = 9;
            const pad = 4.5;
            return (
              <g key={i}>
                {/* 掌 */}
                <ellipse cx={cx} cy={cy + 6} rx={r} ry={r - 2} fill="#ffdde7" stroke="#2b2118" strokeWidth="1.8" />
                {/* 四个肉球 */}
                {[[-5, -6], [-1.5, -9], [2, -9], [5.5, -6]].map(([dx, dy], j) => (
                  <circle key={j} cx={cx + dx} cy={cy + dy} r={pad} fill="#ffdde7" stroke="#2b2118" strokeWidth="1.6" />
                ))}
              </g>
            );
          })}
        </motion.g>

        {/* ---------- 正中偏上：凌乱星 / sparkle ---------- */}
        {/* 复用 HeroDoodle 的那颗凌角星写法 */}
        <motion.path
          d="M500 70 l4 10 11 1 -8 7 2 11 -9 -6 -9 6 2 -11 -8 -7 11 -1z"
          fill="#fde68a"
          stroke="#2b2118"
          strokeWidth="2"
          style={{ transformOrigin: "510px 80px" }}
          animate={{ rotate: [8, 18, 8], scale: [0.9, 1.05, 0.9] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        />
        {/* 小 sparkle × 2 */}
        {[0, 1].map((i) => (
          <motion.path
            key={i}
            d={
              i === 0
                ? "M610 50 l2 6 6 1 -4.5 4 1.5 6 -5.5 -4 -5.5 4 1.5 -6 -4.5 -4 6 -1z"
                : "M420 50 l1.5 5 5 .8 -3.8 3.2 1.2 5 -4.4 -3.2 -4.4 3.2 1.2 -5 -3.8 -3.2 5 -.8z"
            }
            fill={i === 0 ? "#c7e3ff" : "#e3d4ff"}
            stroke="#2b2118"
            strokeWidth="1.8"
            style={{ transformOrigin: i === 0 ? "614px 56px" : "424px 55px" }}
            animate={{ rotate: [0, 12, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: i === 0 ? 5 : 7, ease: "easeInOut", repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </svg>

      {/* ---------- 右下：可点彩蛋（纸飞机 → 飞回 #home） ---------- */}
      <motion.button
        type="button"
        aria-label="飞回首页 ✈️"
        onClick={() =>
          (window as any).__lenis?.scrollTo("#home", { offset: -72 }) ??
          document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })
        }
        className="group absolute bottom-6 right-6 z-10 cursor-pointer outline-none"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, delay: 1.5 }}
        whileHover={{ scale: 1.06, rotate: -3, transition: { duration: 0.25 } }}
        whileTap={{ scale: 0.92 }}
      >
        <span className="sketch-border inline-flex items-center gap-1.5 rounded-full bg-sticker-sun px-4 py-2 font-display text-sm text-ink shadow-sticker transition-transform group-hover:-rotate-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M3 11 L 21 4 L 14 21 L 11 12 L 3 11 Z" fill="#fffaf0" stroke="#2b2118" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          回到小屋 ↑
        </span>
      </motion.button>
    </>
  );
}
