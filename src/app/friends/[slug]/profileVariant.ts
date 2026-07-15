/**
 * 按 slug 稳定分配一个资料页涂鸦风格（纯函数，无 client/server 限制）。
 * 与 FriendProfileDoodle 的变体数保持同步（当前 5 种）。
 *
 * 0 原野 · 远山 + 太阳 + 云朵 + 星屑 + 花丛 + 猫爪 + 纸飞机
 * 1 海洋 · 三层波浪 + 太阳反光 + 海鸟 + 贝壳
 * 2 夜空 · 弯月 + 星座 + 山丘
 * 3 森林 · 松树 + 光束 + 飞鸟
 * 4 几何 · 圆环 + 斜纹 + 三角
 */

// 指定 slug 固定使用某风格（覆盖默认 hash 分配）
const OVERRIDES: Record<string, number> = {
  nian: 0, // 年 → 原野（远山+太阳+云朵+星屑+花丛+猫爪+纸飞机）
};

export function variantForSlug(slug: string): number {
  if (slug in OVERRIDES) return OVERRIDES[slug];
  const n = [...slug].reduce((a, c) => a * 131 + c.charCodeAt(0), 7);
  return Math.abs(n) % 5;
}
