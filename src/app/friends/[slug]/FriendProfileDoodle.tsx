"use client";

import { motion } from "framer-motion";

/**
 * 朋友资料页的全屏手绘涂鸦层。
 *
 * 5 种构图风格完全不一致（元素 / 位置 / 氛围都不同），
 * 按朋友 slug 稳定分配，避免审美疲劳。
 *   0 原野   远山 + 太阳 + 花丛 + 猫爪 + 纸飞机
 *   1 海洋   三层波浪 + 太阳反光 + 海鸟 + 贝壳
 *   2 夜空   弯月 + 星座星点 + 连绵山丘
 *   3 森林   松树剪影 + 太阳光束 + 飞鸟
 *   4 几何   漂浮圆环 + 斜条纹 + 三角
 */

import { variantForSlug } from "./profileVariant";
export function FriendProfileDoodle({
  accent,
  variant = 0,
}: {
  accent: string;
  variant?: number;
}) {
  const light = offset(accent, 28);
  const lighter = offset(accent, 48);
  const deep = offset(accent, -22);
  const ink = "#2b2118";

  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {variant === 0 && <Meadow light={light} lighter={lighter} ink={ink} />}
      {variant === 1 && <Ocean light={light} lighter={lighter} deep={deep} ink={ink} />}
      {variant === 2 && <NightSky light={light} lighter={lighter} ink={ink} />}
      {variant === 3 && <Forest light={light} lighter={lighter} deep={deep} ink={ink} />}
      {variant === 4 && <Geometric light={light} lighter={lighter} ink={ink} />}
    </svg>
  );
}

/* ---------------------------------------------------------------------- */
/* 0 原野 · Meadow                                                       */
/* ---------------------------------------------------------------------- */
function Meadow({
  light,
  lighter,
  ink,
}: {
  light: string;
  lighter: string;
  ink: string;
}) {
  return (
    <g>
      <motion.path
        d="M0 820 L 80 700 L 160 760 L 260 640 L 360 720 L 480 600 L 600 700 L 720 620 L 840 720 L 960 660 L 1000 700 L 1000 1000 L 0 1000 Z"
        fill={light}
        fillOpacity="0.5"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />
      <motion.path
        d="M0 900 L 100 820 L 200 870 L 320 780 L 440 860 L 580 780 L 720 860 L 860 800 L 1000 850 L 1000 1000 L 0 1000 Z"
        fill={lighter}
        fillOpacity="0.6"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.2, ease: "easeOut" }}
      />
      {/* 太阳 右上 */}
      <motion.g
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7, ease: "backOut" }}
        style={{ transformOrigin: "820px 180px" }}
      >
        <circle cx="820" cy="180" r="70" fill={light} stroke={ink} strokeWidth="2.6" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
          const x1 = 820 + 82 * Math.cos((a * Math.PI) / 180);
          const y1 = 180 + 82 * Math.sin((a * Math.PI) / 180);
          const x2 = 820 + 104 * Math.cos((a * Math.PI) / 180);
          const y2 = 180 + 104 * Math.sin((a * Math.PI) / 180);
          return (
            <motion.line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth="2.4" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7 + a / 600, duration: 0.5 }} />
          );
        })}
      </motion.g>
      {/* 花丛 左下 */}
      <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.7, ease: "backOut" }} style={{ transformOrigin: "120px 760px" }}>
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const x = 120 + 16 * Math.cos((a * Math.PI) / 180);
          const y = 760 + 16 * Math.sin((a * Math.PI) / 180);
          return <circle key={a} cx={x} cy={y} r="7" fill={light} stroke={ink} strokeWidth="1.8" />;
        })}
        <circle cx="120" cy="760" r="6" fill={lighter} stroke={ink} strokeWidth="1.8" />
        <line x1="120" y1="774" x2="120" y2="800" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      </motion.g>
      {/* 一串猫爪 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.8 }}>
        {[[200, 888], [275, 878], [350, 885]].map(([cx, cy], i) => (
          <g key={i}>
            <ellipse cx={cx} cy={cy + 5} rx={8} ry={6} fill={light} stroke={ink} strokeWidth="1.6" />
            {[[-4, -5], [-1.5, -8], [2, -8], [5, -5]].map(([dx, dy], j) => (
              <circle key={j} cx={cx + dx} cy={cy + dy} r="3.5" fill={light} stroke={ink} strokeWidth="1.4" />
            ))}
          </g>
        ))}
      </motion.g>
      {/* 纸飞机 右下 */}
      <motion.g initial={{ x: 40, y: 20, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.9 }}>
        <path d="M940 820 Q 820 760, 720 790" fill="none" stroke={ink} strokeWidth="1.6" strokeDasharray="4 6" strokeLinecap="round" />
        <motion.g style={{ transformOrigin: "650px 785px" }} animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }} fill={lighter} stroke={ink} strokeWidth="2.2" strokeLinejoin="round">
          <path d="M620 780 L 660 795 L 648 772 Z" />
          <path d="M648 772 L 660 795 L 672 775 Z" />
        </motion.g>
      </motion.g>
    </g>
  );
}

/* ---------------------------------------------------------------------- */
/* 1 海洋 · Ocean                                                        */
/* ---------------------------------------------------------------------- */
function Ocean({
  light,
  lighter,
  deep,
  ink,
}: {
  light: string;
  lighter: string;
  deep: string;
  ink: string;
}) {
  return (
    <g>
      {/* 三层波浪，占满底部 */}
      <motion.path
        d="M0 760 Q 125 720, 250 760 T 500 760 T 750 760 T 1000 760 L 1000 1000 L 0 1000 Z"
        fill={deep}
        fillOpacity="0.45"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      <motion.path
        d="M0 840 Q 125 800, 250 840 T 500 840 T 750 840 T 1000 840 L 1000 1000 L 0 1000 Z"
        fill={light}
        fillOpacity="0.55"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.15, ease: "easeOut" }}
      />
      <motion.path
        d="M0 920 Q 125 880, 250 920 T 500 920 T 750 920 T 1000 920 L 1000 1000 L 0 1000 Z"
        fill={lighter}
        fillOpacity="0.7"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.3, ease: "easeOut" }}
      />
      {/* 太阳反光（海面倒影光柱） */}
      <motion.g initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: 0.5, duration: 1 }} style={{ transformOrigin: "820px 0" }}>
        {[790, 810, 830, 850].map((x, i) => (
          <motion.line key={i} x1={x} y1={120} x2={x - 30} y2={700}
            stroke={lighter} strokeWidth={4 + i * 2} strokeOpacity="0.35" strokeLinecap="round" />
        ))}
      </motion.g>
      {/* 太阳 右上 */}
      <motion.circle cx="820" cy="120" r="50" fill={light} stroke={ink} strokeWidth="2.6"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: "backOut" }} style={{ transformOrigin: "820px 120px" }} />
      {/* 海鸟（两个 V） */}
      <motion.g initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.8, duration: 0.9 }}>
        <path d="M180 250 l -20 12 l 20 6 l 18 -12 Z" fill={lighter} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
        <path d="M230 210 l -18 10 l 18 5 l 16 -10 Z" fill={light} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      </motion.g>
      {/* 贝壳 / 星散点 */}
      {[[160, 950], [420, 960], [640, 950], [880, 960]].map(([cx, cy], i) => (
        <motion.path key={i} d={`M${cx} ${cy} q 6 -10 12 0 q -6 6 -12 0 Z`} fill={lighter} stroke={ink} strokeWidth="1.6"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 + i * 0.1, duration: 0.5, ease: "backOut" }} />
      ))}
    </g>
  );
}

/* ---------------------------------------------------------------------- */
/* 2 夜空 · Night Sky                                                    */
/* ---------------------------------------------------------------------- */
function NightSky({
  light,
  lighter,
  ink,
}: {
  light: string;
  lighter: string;
  ink: string;
}) {
  return (
    <g>
      {/* 连绵山丘 底部 */}
      <motion.path
        d="M0 880 Q 200 760, 400 840 T 800 820 T 1000 860 L 1000 1000 L 0 1000 Z"
        fill={light}
        fillOpacity="0.6"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />
      {/* 弯月 顶部偏中 */}
      <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8, ease: "backOut" }} style={{ transformOrigin: "700px 200px" }}>
        <mask id="moon-mask">
          <rect width="1000" height="1000" fill="white" />
          <circle cx="735" cy="175" r="60" fill="black" />
        </mask>
        <circle cx="700" cy="200" r="70" fill={lighter} stroke={ink} strokeWidth="2.6" mask="url(#moon-mask)" />
      </motion.g>
      {/* 星座 — 多点星 */}
      {[
        { cx: 150, cy: 160, r: 5 },
        { cx: 250, cy: 240, r: 3 },
        { cx: 380, cy: 150, r: 4 },
        { cx: 520, cy: 300, r: 3 },
        { cx: 900, cy: 350, r: 4 },
        { cx: 180, cy: 400, r: 3 },
        { cx: 950, cy: 160, r: 3 },
      ].map((s, i) => (
        <motion.circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={lighter} stroke={ink} strokeWidth="1.8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: [0.6, 1, 0.6] }}
          transition={{ delay: 0.6 + i * 0.12, duration: 0.5, repeat: Infinity, repeatDelay: 2 }} />
      ))}
      {/* 流星 */}
      <motion.path d="M120 120 L 200 200" stroke={lighter} strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 1, 0] }}
        transition={{ delay: 1.2, duration: 0.8, repeat: Infinity, repeatDelay: 4 }} />
      {/* 草丛剪影 左下 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}>
        {[[60, 900, -15], [90, 900, -22], [120, 900, -12], [150, 900, -20]].map(([x, y, h], i) => (
          <path key={i} d={`M${x} ${y} q 8 ${h} 16 0 Z`} fill={light} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
        ))}
      </motion.g>
    </g>
  );
}

/* ---------------------------------------------------------------------- */
/* 3 森林 · Forest                                                       */
/* ---------------------------------------------------------------------- */
function Forest({
  light,
  lighter,
  deep,
  ink,
}: {
  light: string;
  lighter: string;
  deep: string;
  ink: string;
}) {
  return (
    <g>
      {/* 地面 */}
      <motion.path d="M0 920 L 1000 920 L 1000 1000 L 0 1000 Z" fill={light} fillOpacity="0.5"
        stroke={ink} strokeWidth="2.4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} />
      {/* 一排松树剪影 */}
      {[[120, 920, 1], [260, 920, 1.3], [400, 920, 0.9], [560, 920, 1.4], [700, 920, 1], [860, 920, 1.2]].map(([x, y, s], i) => (
        <motion.g key={i} initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: "backOut" }} style={{ transformOrigin: `${x}px ${y}px` }}>
          <polygon points={`${x},${y} ${x - 40 * s},${y} ${x},${y - 150 * s}`} fill={deep} fillOpacity="0.55" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points={`${x},${y - 70 * s} ${x - 55 * s},${y - 70 * s} ${x},${y - 150 * s}`} fill={deep} fillOpacity="0.7" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        </motion.g>
      ))}
      {/* 太阳 + 光束 右上 */}
      <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7, ease: "backOut" }} style={{ transformOrigin: "830px 170px" }}>
        <circle cx="830" cy="170" r="55" fill={lighter} stroke={ink} strokeWidth="2.6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const x2 = 830 + 90 * Math.cos((a * Math.PI) / 180);
          const y2 = 170 + 90 * Math.sin((a * Math.PI) / 180);
          return <motion.line key={a} x1={830} y1={170} x2={x2} y2={y2} stroke={ink} strokeWidth="2" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8 + a / 360, duration: 0.4 }} />;
        })}
      </motion.g>
      {/* 飞鸟 */}
      <motion.g initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}>
        {[[300, 260], [340, 240], [320, 280]].map(([x, y], i) => (
          <path key={i} d={`M${x - 12} ${y + 4} Q ${x} ${y - 6} ${x + 12} ${y + 4}`} fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        ))}
      </motion.g>
    </g>
  );
}

/* ---------------------------------------------------------------------- */
/* 4 几何 · Geometric                                                    */
/* ---------------------------------------------------------------------- */
function Geometric({
  light,
  lighter,
  ink,
}: {
  light: string;
  lighter: string;
  ink: string;
}) {
  return (
    <g>
      {/* 斜条纹背景带 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        {[-200, 0, 200, 400, 600, 800].map((y, i) => (
          <rect key={i} x="-100" y={y} width="1200" height="60" fill={i % 2 === 0 ? light : "transparent"}
            stroke={ink} strokeWidth="2" strokeDasharray="6 8" transform={`rotate(-12 500 500)`} />
        ))}
      </motion.g>
      {/* 漂浮圆环 */}
      {[[200, 250, 60], [780, 320, 45], [500, 600, 80], [160, 620, 35], [850, 640, 55]].map(([cx, cy, r], i) => (
        <motion.circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth="2.4"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: [0, 15, 0] }}
          transition={{ delay: 0.4 + i * 0.15, duration: 0.7, repeat: Infinity, repeatDelay: 3 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }} />
      ))}
      {/* 实心圆点 */}
      {[[330, 420], [640, 230], [700, 520], [420, 780]].map(([cx, cy], i) => (
        <motion.circle key={i} cx={cx} cy={cy} r="14" fill={lighter} stroke={ink} strokeWidth="2"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: "backOut" }} />
      ))}
      {/* 三角 */}
      <motion.polygon points="500 120 460 200 540 200" fill={light} stroke={ink} strokeWidth="2.4" strokeLinejoin="round"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7, ease: "backOut" }} style={{ transformOrigin: "500px 160px" }} />
      <motion.polygon points="260 720 230 780 290 780" fill={lighter} stroke={ink} strokeWidth="2.2" strokeLinejoin="round"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6, ease: "backOut" }} style={{ transformOrigin: "260px 750px" }} />
    </g>
  );
}

/* ---------------------------------------------------------------------- */
/* helpers                                                                */
/* ---------------------------------------------------------------------- */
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
