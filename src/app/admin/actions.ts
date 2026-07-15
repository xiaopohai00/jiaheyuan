"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createFriend,
  deleteFriend,
  listFriends,
  updateFriend,
  type FriendInput,
} from "@/lib/db";

const SECRET = process.env.ADMIN_SECRET ?? "wpc18912";

/** 登录 */
export async function loginAction(formData: FormData): Promise<{ error: string } | undefined> {
  const pass = String(formData.get("password") ?? "");
  const SEC = process.env.ADMIN_SECRET ?? "wpc18912";
  if (pass !== SEC) {
    return { error: "口令不对喵 🐱" };
  }
  const c = await cookies();
  c.set("admin", SEC, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/admin");
}

/** 登出 */
export async function logoutAction() {
  const c = await cookies();
  c.delete("admin");
  redirect("/admin/login");
}

/** 朋友列表 */
export async function listFriendsAction() {
  return listFriends();
}

/** 创建朋友 */
export async function createFriendAction(formData: FormData) {
  const input = parseFriendForm(formData);
  const friend = await createFriend(input);
  revalidatePath("/");
  revalidatePath("/admin");
  redirect(`/admin/friends/${friend.id}/edit`);
}

/** 更新朋友 */
export async function updateFriendAction(
  id: string,
  formData: FormData
): Promise<{ ok: true }> {
  const input = parseFriendForm(formData);
  await updateFriend(id, input);
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/admin/friends/${id}/edit`);
  return { ok: true };
}

/** 删除朋友 */
export async function deleteFriendAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteFriend(id);
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

/* ---------- 解析表单 ---------- */

function parseFriendForm(formData: FormData): FriendInput {
  const linkLabels = formData.getAll("link_label[]") as string[];
  const linkUrls = formData.getAll("link_url[]") as string[];
  const linkIcons = formData.getAll("link_icon[]") as string[];

  const links = linkLabels
    .map((label, i) => ({
      label: String(label ?? "").trim(),
      url: String(linkUrls[i] ?? "").trim(),
      icon: String(linkIcons[i] ?? "").trim() || undefined,
    }))
    .filter((l) => l.url);

  const photos = (formData.getAll("photo_url[]") as string[])
    .map((p) => String(p ?? "").trim())
    .filter(Boolean);

  const accent = String(formData.get("accent") ?? "").trim();
  const published = formData.get("published") === "on";
  const order = Number(formData.get("order") ?? 0);

  return {
    slug: String(formData.get("slug") ?? "").trim() || undefined,
    nickname: String(formData.get("nickname") ?? "").trim(),
    avatarUrl: String(formData.get("avatar_url") ?? "").trim() || null,
    tagline: String(formData.get("tagline") ?? "").trim(),
    bio: String(formData.get("bio") ?? "").trim(),
    tags: String(formData.get("tags") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    links,
    photos,
    douyin: String(formData.get("douyin") ?? "").trim() || null,
    douyinImage: String(formData.get("douyinImage") ?? "").trim() || null,
    accent: accent || undefined,
    published,
    order: Number.isFinite(order) ? order : 0,
  };
}
