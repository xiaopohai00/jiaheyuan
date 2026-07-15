"use client";

/** 回到顶部按钮：独立 client 边界，避免在 RSC 里传递 onClick */
export function BackToTopButton() {
  const onClick = () =>
    (window as any).__lenis?.scrollTo(0) ??
    window.scrollTo({ top: 0, behavior: "smooth" });
  return (
    <button
      type="button"
      onClick={onClick}
      className="group absolute bottom-6 right-6 z-10 cursor-pointer outline-none"
      aria-label="回到顶部"
    >
      <span className="sketch-border inline-flex items-center gap-1.5 rounded-full bg-sticker-sun px-4 py-2 font-display text-sm text-ink shadow-sticker transition-transform hover:-rotate-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 19 V 5 M5 12 L 12 5 L 19 12" stroke="#2b2118" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        回到顶部 ↑
      </span>
    </button>
  );
}
