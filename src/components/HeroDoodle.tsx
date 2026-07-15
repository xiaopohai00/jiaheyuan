"use client";

import { motion } from "framer-motion";

/** Hero区 的大号手绘涂鸦装饰（太阳/星星/山/纸飞机） */
export function HeroDoodle() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 360 240"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
    >
      {/* 远山轮廓 */}
      <motion.path
        d="M0 200 L 60 130 L 120 170 L 180 90 L 240 150 L 320 110 L 360 140 L 360 240 L 0 240 Z"
        fill="#d6f5e3"
        fillOpacity="0.55"
        stroke="#2b2118"
        strokeWidth="2"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      {/* 太阳 */}
      <motion.g
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6, ease: "backOut" }}
        style={{ transformOrigin: "280px 60px" }}
      >
        <circle cx="280" cy="60" r="32" fill="#fde68a" stroke="#2b2118" strokeWidth="2.4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const r1 = 38;
          const r2 = 52;
          const x1 = 280 + r1 * Math.cos((a * Math.PI) / 180);
          const y1 = 60 + r1 * Math.sin((a * Math.PI) / 180);
          const x2 = 280 + r2 * Math.cos((a * Math.PI) / 180);
          const y2 = 60 + r2 * Math.sin((a * Math.PI) / 180);
          return (
            <motion.line
              key={a}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="#2b2118" strokeWidth="2.4" strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.7 + a / 720, duration: 0.5 }}
            />
          );
        })}
      </motion.g>

      {/* 凌乱星 */}
      <motion.path
        d="M40 60 l4 10 11 1 -8 7 2 11 -9 -6 -9 6 2 -11 -8 -7 11 -1z"
        fill="#ffdde7" stroke="#2b2118" strokeWidth="2"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 18 }}
        transition={{ delay: 0.7, duration: 0.6, ease: "backOut" }}
        style={{ transformOrigin: "50px 70px" }}
      />

      {/* 纸飞机 */}
      <motion.g
        initial={{ x: -40, y: 20, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        <path
          d="M80 180 L 130 155 L 105 148 L 80 180 M105 148 L 130 155 L 118 138 Z"
          fill="#fffaf0" stroke="#2b2118" strokeWidth="2" strokeLinejoin="round"
        />
      </motion.g>

      {/* 左上角云朵 */}
      <motion.g
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
      >
        <path
          d="M20 50 Q 28 36 44 42 Q 52 32 66 40 Q 78 38 76 52 Q 84 56 76 62 L 28 62 Q 18 58 20 50 Z"
          fill="#fffaf0"
          stroke="#2b2118"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* 飘浮小星屑 */}
      <motion.path
        d="M150 44 l2.5 6 6.5 0.5 -5 4.5 1.5 6.5 -5.5 -3.5 -5.5 3.5 1.5 -6.5 -5 -4.5 6.5 -0.5 z"
        fill="#e3d4ff"
        stroke="#2b2118"
        strokeWidth="2"
        strokeLinejoin="round"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.5, ease: "backOut" }}
        style={{ transformOrigin: "153px 51px" }}
      />
      <motion.circle
        cx="200"
        cy="38"
        r="3"
        fill="#c7e3ff"
        stroke="#2b2118"
        strokeWidth="2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.25, duration: 0.4, ease: "backOut" }}
        style={{ transformOrigin: "200px 38px" }}
      />

      {/* 左下角小丛草 */}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
      >
        <path d="M22 224 Q 26 208 30 224 M34 224 Q 38 204 42 224 M46 224 Q 50 210 54 224" stroke="#86efac" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M50 220 Q 56 212 60 222" stroke="#86efac" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </motion.g>

      {/* 右下角小花 */}
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6, ease: "backOut" }}
        style={{ transformOrigin: "300px 210px" }}
      >
        <circle cx="300" cy="210" r="6" fill="#ffdde7" stroke="#2b2118" strokeWidth="2" />
        {[0, 72, 144, 216, 288].map((a) => {
          const x = 300 + 9 * Math.cos((a * Math.PI) / 180);
          const y = 210 + 9 * Math.sin((a * Math.PI) / 180);
          return <circle key={a} cx={x} cy={y} r="4.5" fill="#fffaf0" stroke="#2b2118" strokeWidth="1.6" />;
        })}
        <line x1="300" y1="218" x2="300" y2="232" stroke="#2b2118" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}
