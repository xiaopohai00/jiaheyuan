import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createFriendAction } from "../../actions";
import { FriendFormClient } from "@/components/FriendForm.client";

const SECRET = process.env.ADMIN_SECRET ?? "wpc18912";

export default async function NewFriendPage() {
  if ((await cookies()).get("admin")?.value !== SECRET) redirect("/admin/login");

  const action = async (formData: FormData) => {
    "use server";
    await createFriendAction(formData);
  };

  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-3xl">＋ 新增朋友</h1>
        <Link
          href="/admin"
          className="rounded-full border-2 border-sketch bg-paper-2 px-4 py-2 font-display text-sm shadow-sticker hover:bg-sticker-lilac"
        >
          ← 返回列表
        </Link>
      </header>

      {/* 客户端表单：里头的真实 <form action={action}> 走 server action */}
      <FriendFormClient type="create" action={action} />
    </main>
  );
}
