"use client";

import { useFormStatus } from "react-dom";

/** 删除按钮：调用 server action 然后刷新 */
export function DeleteFriendButton({
  action,
  friendName,
  friendId,
}: {
  action: (formData: FormData) => Promise<void>;
  friendName: string;
  friendId: string;
}) {
  const { pending } = useFormStatus();
  return (
    <form action={action} className="inline">
      <input type="hidden" name="id" value={friendId} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full border-2 border-sketch bg-sticker-pink px-3 py-1 font-display text-sm shadow-sticker transition-transform hover:rotate-2 disabled:opacity-50"
        onClick={(e) => {
          if (!confirm(`确定删除「${friendName}」? 不可恢复哦`)) {
            e.preventDefault();
          }
        }}
      >
        删 🗑
      </button>
    </form>
  );
}
