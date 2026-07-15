import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { cookies } from "next/headers";
import { FriendFormClient } from "@/components/FriendForm.client";
import { updateFriendAction } from "../../../actions";
import { type Friend, getFriend } from "@/lib/db";

const SECRET = process.env.ADMIN_SECRET ?? "wpc18912";

export default async function EditFriendPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if ((await cookies()).get("admin")?.value !== SECRET) redirect("/admin/login");

  const all = await findAllFriends();
  const friend = all.find((f) => f.id === id);
  if (!friend) notFound();

  const action = async (formData: FormData) => {
    "use server";
    await updateFriendAction(id, formData);
  };

  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-3xl">✏️ 编辑：{friend.nickname}</h1>
        <div className="flex gap-2">
          <Link
            href={`/admin/friends/${friend.id}/preview`}
            className="rounded-full border-2 border-sketch bg-paper-2 px-4 py-2 font-display text-sm shadow-sticker hover:bg-sticker-mint"
          >
            👁 预览卡片
          </Link>
          <Link
            href="/admin"
            className="rounded-full border-2 border-sketch bg-paper-2 px-4 py-2 font-display text-sm shadow-sticker hover:bg-sticker-lilac"
          >
            ← 返回列表
          </Link>
        </div>
      </header>

      <FriendFormClient type="edit" friend={friend} action={action} id={friend.id} />
    </main>
  );
}

/** 取得所有朋友（包括草稿） */
async function findAllFriends() {
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();
  const rows = await prisma.friend.findMany({
    orderBy: [{ order: "desc" }, { createdAt: "asc" }],
  });
  await prisma.$disconnect();
  return rows.map((r) => ({
    ...r,
    tags: (r.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
    links: JSON.parse(r.links ?? "[]"),
    photos: JSON.parse(r.photos ?? "[]"),
    accent: r.accent ?? "#fef3c7",
  })) as Friend[];
}
