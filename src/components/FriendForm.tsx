import type { ReactNode } from "react";

/** 表格包裹容器 */
export function FriendTable({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-sm border-2 border-sketch bg-paper-2 shadow-card">
      <table className="w-full whitespace-nowrap text-left">
        <thead className="border-b-2 border-sketch bg-paper">
          <tr className="font-display text-sm">
            <th className="px-4 py-3">朋友</th>
            <th className="hidden px-4 py-3 md:table-cell">一句话</th>
            <th className="hidden px-4 py-3 lg:table-cell">标签</th>
            <th className="hidden px-4 py-3 sm:table-cell">状态</th>
            <th className="px-4 py-3">排序</th>
            <th className="px-4 py-3 text-right">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-sketch/40">{children}</tbody>
      </table>
    </div>
  );
}

/** 朋友表单（共用：新建 / 更新）—— 客户端组件在 FriendForm.client.tsx */
export { FriendFormClient } from "./FriendForm.client";
