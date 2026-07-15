import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { FriendTable } from "@/components/FriendForm";
import { DeleteFriendButton } from "@/components/DeleteFriendButton";
import { listFriendsAction, logoutAction, deleteFriendAction } from "./actions";
import type { Friend } from "@/lib/db";

import { Avatar } from "@/components/ui";

const SECRET = process.env.ADMIN_SECRET ?? "wpc18912";

/** 朋友行 —— 纯表格列，不含表单 */
function FriendRow({ friend }: { friend: Friend }) {
  return (
    <tr>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar name={friend.nickname} accent={friend.accent} avatarUrl={friend.avatarUrl} size={40} />
          <div>
            <div className="font-display text-lg leading-tight">{friend.nickname}</div>
            <div className="text-xs text-ink-soft">{friend.slug}</div>
          </div>
        </div>
      </td>
      <td className="hidden px-4 py-3 text-sm text-ink-soft md:table-cell">{friend.tagline}</td>
      <td className="hidden px-4 py-3 lg:table-cell">
        <div className="flex max-w-xs flex-wrap gap-1">
          {friend.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full border border-sketch bg-paper-2 px-2 py-0.5 text-xs">
              {t}
            </span>
          ))}
          {friend.tags.length > 3 && (
            <span className="text-xs text-ink-soft">+{friend.tags.length - 3}</span>
          )}
        </div>
      </td>
      <td className="hidden px-4 py-3 text-sm text-ink-soft sm:table-cell">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border-2 border-sketch px-2.5 py-0.5 ${
            friend.published ? "bg-sticker-mint" : "bg-paper opacity-60"
          }`}
        >
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              friend.published ? "bg-emerald-500" : "bg-ink-soft"
            }`}
          />
          {friend.published ? "已上线" : "草稿"}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-ink-soft">{friend.order}</td>
      <td className="px-4 py-3 text-right">
        <a
          href={`/admin/friends/${friend.id}/edit`}
          className="mr-2 inline-block rounded-full border-2 border-sketch bg-sticker-sun px-3 py-1 font-display text-sm shadow-sticker transition-transform hover:-rotate-2"
        >
          编辑 ✏️
        </a>
        <DeleteFriendButton
          action={deleteFriendAction}
          friendName={friend.nickname}
          friendId={friend.id}
        />
      </td>
    </tr>
  );
}

export default async function AdminIndexPage() {
  const authed = (await cookies()).get("admin")?.value;
  if (authed !== SECRET) redirect("/admin/login");

  const friends = await listFriendsAction();

  return (
    <main className="mx-auto max-w-6xl p-6">
      <header className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-3xl">📇 朋友们 · 管理</h1>
          <p className="text-ink-soft">
            共 {friends.length} 位朋友。改完首页会自动刷新缓存。
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/friends/new"
            className="sketch-border rounded-full bg-sticker-mint px-4 py-2 font-display text-sm shadow-sticker"
          >
            ＋ 新增朋友
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-full border-2 border-sketch bg-sticker-pink px-4 py-2 font-display text-sm shadow-sticker"
            >
              登出
            </button>
          </form>
          <Link
            href="/"
            className="rounded-full border-2 border-sketch bg-paper-2 px-4 py-2 font-display text-sm shadow-sticker"
          >
            🌐 看首页
          </Link>
        </div>
      </header>

      {friends.length === 0 ? (
        <p className="rounded-sm border-2 border-dashed border-sketch/60 p-8 text-center text-ink-soft">
          还没有朋友哦。去 <Link href="/admin/friends/new" className="underline">新增朋友 ✨</Link>
        </p>
      ) : (
        <FriendTable>
          {friends.map((f) => (
            <FriendRow key={f.id} friend={f} />
          ))}
        </FriendTable>
      )}

      <footer className="mt-6 text-sm text-ink-soft">
        提示：所有改动都存在 <code className="rounded bg-paper-2 px-2">prisma/dev.db</code>，数据库状态会保留到下次 seed。
      </footer>
    </main>
  );
}
