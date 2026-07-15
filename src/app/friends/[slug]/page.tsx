import Link from "next/link";
import { notFound } from "next/navigation";
import { getFriend, listFriends } from "@/lib/db";
import { Avatar } from "@/components/ui";
import { Highlight, StickerBadge, Tape } from "@/components/Stickers";
import { FriendProfileDoodle } from "./FriendProfileDoodle";
import { variantForSlug } from "./profileVariant";
import { BackToTopButton } from "./BackToTopButton";
import { PhotoGallery } from "./PhotoGallery";
import { DouyinPhoneCard } from "./DouyinPhoneCard";

export const dynamic = "force-dynamic";

export default async function FriendProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const friend = await getFriend(slug);
  if (!friend) notFound();

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: friend.accent }}
    >
      {/* 全屏手绘涂鸦层：用朋友的主调色衍生浅色填彩，铺满整个视窗 */}
      <FriendProfileDoodle accent={friend.accent} variant={variantForSlug(friend.slug)} />

      <div className="relative z-10 mx-auto max-w-2xl px-6 py-20">
        {/* 顶部小导航 */}
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/#friends"
            className="sketch-border rounded-full bg-paper-2/90 px-4 py-1.5 font-display text-sm text-ink-soft shadow-sticker backdrop-blur transition-transform hover:-rotate-1"
          >
            ← 回到朋友们
          </Link>
          <span className="rotate-2 rounded-full border-2 border-sketch bg-paper-2/90 px-3 py-1 font-display text-sm text-ink-soft shadow-sticker backdrop-blur">
            ✦ #{friend.slug}
          </span>
        </div>

        {/* 头像 + 名字 + tagline */}
        <header className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <Avatar
            name={friend.nickname}
            accent={friend.accent}
            avatarUrl={friend.avatarUrl}
            size={132}
          />
          <div>
            <h1 className="font-display text-6xl leading-none md:text-7xl">{friend.nickname}</h1>
            <p className="mt-3 text-lg" style={{ color: contrastSoft(friend.accent) }}>
              {friend.tagline}
            </p>
          </div>
        </header>

        {/* 折线分隔 */}
        <svg className="my-10 w-full" width="100%" height="6" viewBox="0 0 500 6" preserveAspectRatio="none" aria-hidden>
          <path d="M0 3 Q 12 0, 25 3 T 50 3 T 75 3 T 100 3 T 125 3 T 150 3 T 175 3 T 200 3 T 225 3 T 250 3 T 275 3 T 300 3 T 325 3 T 350 3 T 375 3 T 400 3 T 425 3 T 450 3 T 475 3 T 500 3"
            fill="none" stroke={rgba(friend.accent, 0.45)} strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* 照片墙 */}
        <section className="mb-10">
          <h2 className="mb-4 font-display text-3xl">照片墙</h2>
          {friend.photos.length > 0 ? (
            <PhotoGallery photos={friend.photos} />
          ) : (
            <p className="rounded-sm border-2 border-dashed border-sketch/60 px-4 py-6 text-center font-display text-ink-soft">
              站长还没给 {friend.nickname} 上传照片 📷
            </p>
          )}
        </section>

        {/* 长文介绍 */}
        {friend.bio && (
          <section className="mb-10">
            <h2 className="mb-3 font-display text-3xl">
              <Highlight color={offset(friend.accent, 18)}>详细</Highlight> 介绍
            </h2>
            <p className="whitespace-pre-wrap text-lg leading-relaxed" style={{ color: contrastSoft(friend.accent) }}>
              {friend.bio}
            </p>
          </section>
        )}

        {/* 性格标签 */}
        {friend.tags.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-3 font-display text-3xl">性格标签</h2>
            <div className="flex flex-wrap gap-3">
              {friend.tags.map((t, i) => (
                <StickerBadge
                  key={t}
                  color={[offset(friend.accent, 10), offset(friend.accent, 20), offset(friend.accent, 30), offset(friend.accent, 40)][i % 4]}
                  rotate={(i % 5) - 2}
                >
                  {t}
                </StickerBadge>
              ))}
            </div>
          </section>
        )}

        {/* 社交链接 — 真实手机框 + 抖音主页截图 */}
        <section className="mb-10">
          <h2 className="mb-4 font-display text-3xl">社交账号</h2>
          <div className="flex flex-wrap gap-6">
            <DouyinPhoneCard
              url={friend.douyin ?? ""}
              image={friend.douyinImage}
              nickname={friend.nickname}
            />
          </div>
        </section>

        {/* 底部胶带装饰 */}
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
          <Tape rotate={-2} />
        </div>
      </div>

      <BackToTopButton />
    </main>
  );
}

/* ---------- helpers ---------- */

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

function rgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function contrastSoft(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 150 ? "rgba(43,33,24,0.62)" : "rgba(43,33,24,0.55)";
}

function iconGlyph(icon?: string): string {
  switch (icon) {
    case "bilibili": return "📺";
    case "video": return "🎬";
    case "github":
    case "code": return "<>";
    case "palette": return "🎨";
    case "book": return "📖";
    case "music": return "🎵";
    default: return "🔗";
  }
}
