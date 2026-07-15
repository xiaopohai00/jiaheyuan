"use client";

import { useState } from "react";
import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "../actions";

export default function AdminLoginPage() {
  // useActionState 接管返回值，form action 自身满足 void 要求；
  // 适配 loginAction 的 (formData) 签名为 (state, formData)。
  const [state, formAction, pending] = useActionState(
    async (_prev: { error: string } | undefined, formData: FormData) => loginAction(formData),
    undefined,
  );

  const [pwd, setPwd] = useState("");

  return (
    <main className="min-h-screen overflow-hidden p-8">
      {/* 背景涂鸦装饰 */}
      <div className="pointer-events-none fixed inset-0 -z-10 select-none" aria-hidden>
        {/* 远方小山 */}
        <svg className="absolute bottom-0 left-0 w-full" height="180" viewBox="0 0 800 180" preserveAspectRatio="none">
          <path d="M0 140 Q 80 60 160 110 T 320 90 T 480 120 T 640 70 T 800 100 L 800 180 L 0 180 Z" fill="#d6f5e3" />
          <path d="M0 160 Q 100 100 200 140 T 400 120 T 600 150 T 800 130 L 800 180 L 0 180 Z" fill="#b7e4c7" />
        </svg>
        {/* 太阳 / 月亮 */}
        <svg className="absolute right-12 top-12 h-24 w-24" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="26" fill="#fde68a" stroke="#2b2118" strokeWidth="2.4" />
          <circle cx="40" cy="42" r="3" fill="#2b2118" />
          <circle cx="56" cy="42" r="3" fill="#2b2118" />
          <path d="M40 54 Q48 60 56 54" stroke="#2b2118" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M22 48 L16 48 M74 48 L80 48 M48 22 L48 16 M48 74 L48 80" stroke="#2b2118" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        {/* 纸飞机 */}
        <svg className="absolute left-[15%] top-32 h-12 w-12 rotate-[-15deg]" viewBox="0 0 48 48">
          <path d="M4 24 L44 8 L36 40 L24 28 L4 24 M24 28 L44 8" fill="#fffaf0" stroke="#2b2118" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        {/* 凌乱的星星 */}
        <svg className="absolute left-[8%] top-[45%] h-12 w-12 rotate-12" viewBox="0 0 48 48">
          <path d="M24 4 L28 18 L42 20 L30 28 L34 42 L24 34 L14 42 L18 28 L6 20 L20 18 Z" fill="#ffdde7" stroke="#2b2118" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <svg className="absolute right-[10%] bottom-[40%] h-9 w-9 -rotate-12" viewBox="0 0 32 32">
          <path d="M16 2 L19 12 L29 12 L21 18 L24 28 L16 22 L8 28 L11 18 L3 12 L13 12 Z" fill="#e3d4ff" stroke="#2b2118" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        {/* 小圆点 */}
        <svg className="absolute right-[25%] top-40 h-6 w-6 rotate-12" viewBox="0 0 24 24">
          <path d="M12 2 L14 9 L21 11 L15 14 L17 21 L12 17 L7 21 L9 14 L3 11 L10 9 Z" fill="#c7e3ff" stroke="#2b2118" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        {/* 底部草丛 */}
        <svg className="absolute bottom-0 right-32 h-16 w-32" viewBox="0 0 128 64">
          <path d="M4 64 Q 8 40 12 64 M14 64 Q 18 36 22 64 M26 64 Q 30 44 34 64 M90 64 Q 94 40 98 64 M102 64 Q 106 36 110 64 M114 64 Q 118 44 122 64" stroke="#86efac" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
        {/* 便签纸 */}
        <div className="absolute left-[12%] top-[28%] h-16 w-14 rotate-[-8deg] bg-sticker-sun shadow-sticker" />
        <div className="absolute right-[18%] top-[35%] h-14 w-12 rotate-[6deg] bg-sticker-mint shadow-sticker" />
      </div>

      <div className="mx-auto max-w-md">
        {/* 小牌子标题 */}
        <div className="mb-2 flex justify-start">
          <span className="inline-block rotate-[-3deg] rounded-full bg-sticker-lilac px-4 py-1 font-display text-sm text-ink shadow-sticker">
            ✨ 仅管理员可见
          </span>
        </div>

        <h1 className="font-display text-5xl leading-none">
          欢迎来到
          <br />
          后台小木屋 🪵
        </h1>
        <p className="mt-3 max-w-xs text-ink-soft">
          输入口令把门敲，朋友们的小屋由你照料～
        </p>

        <form action={formAction} className="mt-8 space-y-4">
          <div className="relative">
            <input
              type="password"
              name="password"
              placeholder="🔑 在这里输入口令…"
              className="sketch-input pl-11"
              autoFocus
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
            />
          </div>
          {state?.error && (
            <p className="rounded-full border-2 border-sketch bg-sticker-pink px-4 py-2 text-center font-display text-sm text-ink shadow-sticker">
              {state.error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending || !pwd}
            className="sketch-border w-full rounded-full bg-sticker-sun px-6 py-2.5 font-display text-lg shadow-sticker active:scale-95 disabled:opacity-50"
          >
            {pending ? "推门中…" : "推门进去 🐾"}
          </button>
          <p className="text-center">
            <Link
              href="/"
              className="sketch-border inline-block rounded-full bg-sticker-mint px-4 py-1.5 font-display text-sm text-ink shadow-sticker transition-transform hover:-rotate-1"
            >
              ← 回到朋友们的小屋
            </Link>
          </p>
        </form>

        {/* 底部小提示 */}
        <div className="mt-10 inline-block rotate-[2deg] rounded-2xl border-2 border-dashed border-sketch/60 bg-paper-2/80 px-4 py-2 font-display text-sm text-ink-soft">
          💡 门牌：wpc18912
        </div>
      </div>
    </main>
  );
}
