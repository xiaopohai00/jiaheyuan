"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

/**
 * 用 Lenis 做丝滑滚动，给导航栏 / 任意按钮提供 `scrollTo(id)` API。
 * 同时暴露当前已进入哪个 section id，用于导航栏高亮当前区块。
 */
const LenisContext = createContext<{
  scrollTo: (target: string | number) => void;
  lenis: any | null;
}>({
  scrollTo: () => {},
  lenis: null,
});

export function useLenis() {
  return useContext(LenisContext);
}

const SECTIONS = ["home", "friends", "about"];

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<any>(null);
  const [activeId, setActiveId] = useState<string>(SECTIONS[0]);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    // 动态 import 避免 SSR
    let disposed = false;
    let observer: IntersectionObserver | null = null;
    let raf = 0;

    (async () => {
      const { default: Lenis } = await import("lenis");
      if (disposed) return;

      const lenis = new Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;
      (window as any).__lenis = lenis; // 方便外部访问

      const tick = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      // 监听当前 section
      observer = new IntersectionObserver(
        (entries) => {
          // 取可见比例最高的作为 active
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]) setActiveId(visible[0].target.id);
        },
        { threshold: [0.35, 0.6] }
      );
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer!.observe(el);
      });
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
      lenisRef.current?.destroy();
      lenisRef.current = null;
      delete (window as any).__lenis;
    };
  }, [pathname]);

  const scrollTo = useMemo(
    () => (target: string | number) => {
      // 优先用 Lenis 平滑滚动
      const lenis = lenisRef.current;
      if (lenis) {
        if (typeof target === "number") {
          lenis.scrollTo(target, { offset: -72 });
          return;
        }
        const el = document.getElementById(target);
        if (el) {
          lenis.scrollTo(el, { offset: -72 });
          return;
        }
      }
      // Lenis 还没加载完：退回原生 scrollIntoView
      if (typeof target === "number") {
        window.scrollTo({ top: target - 72, behavior: "smooth" });
      } else {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  return (
    <LenisContext.Provider value={{ scrollTo, lenis: lenisRef.current }}>
      <SmoothScrollNav activeId={activeId} scrollTo={scrollTo} />
      {children}
    </LenisContext.Provider>
  );
}

function SmoothScrollNav({
  activeId,
  scrollTo,
}: {
  activeId: string;
  scrollTo: (t: string) => void;
}) {
  const labels: Record<string, string> = {
    home: "🏠 首页",
    friends: "👯 朋友们",
    about: "📮 关于我",
  };
  return (
    <nav className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex gap-2 rounded-full border-2 border-sketch bg-paper-2/90 px-3 py-2 shadow-sticker backdrop-blur">
        {SECTIONS.map((id) => {
          const isActive = activeId === id;
          return (
            <motion.button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className={`relative cursor-pointer overflow-hidden rounded-full px-4 py-1.5 outline-none ${
                isActive
                  ? "bg-sticker-sun text-ink shadow-sticker"
                  : "text-ink-soft hover:bg-paper"
              }`}
              whileHover={
                isActive
                  ? { scale: 1.08 }
                  : { scale: 1.05, rotate: [-1, 1.5, -1, 0], transition: { duration: 0.35 } }
              }
              whileTap={{ scale: 0.85 }}
              animate={{
                scale: isActive ? 1.08 : 1,
                rotate: isActive ? -2 : 0,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              {/* 点击涟漪 */}
              <motion.span
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(43,33,24,0.22) 0%, transparent 70%)",
                }}
                initial={{ scale: 0, opacity: 0 }}
                whileTap={{ scale: [0, 1.6], opacity: [0, 0.6, 0] }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />

              {/* 选中态右上角小星星 */}
              {isActive && (
                <motion.span
                  className="pointer-events-none absolute -right-1 -top-1 text-xs"
                  initial={{ scale: 0, opacity: 0, y: 4 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ delay: 0.06, duration: 0.25, ease: "backOut" }}
                >
                  ✨
                </motion.span>
              )}

              <span className="relative z-10 inline-block font-display text-sm">
                {labels[id]}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
