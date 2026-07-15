import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

/* ---------- 应用层类型（数据库字段已 decode） ---------- */

export interface FriendLink {
  label: string;
  url: string;
  icon?: string;
}

export interface Friend {
  id: string;
  slug: string;
  nickname: string;
  avatarUrl: string | null;
  tagline: string;
  bio: string;
  tags: string[];
  links: FriendLink[];
  photos: string[];
  douyin: string | null;
  douyinImage: string | null;
  accent: string;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

/** 把 Prisma row decode links[] / photos[] 成 typed Friend */
function decode(row: any): Friend {
  let links: FriendLink[] = [];
  try {
    links = JSON.parse(row.links ?? "[]");
  } catch {
    links = [];
  }
  let photos: string[] = [];
  try {
    const raw = JSON.parse(row.photos ?? "[]");
    photos = Array.isArray(raw) ? raw.filter((p) => typeof p === "string") : [];
  } catch {
    photos = [];
  }
  return {
    ...row,
    tags: (row.tags ?? "")
      .split(",")
      .map((t: string) => t.trim())
      .filter(Boolean),
    links,
    photos,
    douyin: row.douyin || null,
    douyinImage: row.douyinImage || null,
    accent: row.accent ?? "#fef3c7",
  };
}

/* ---------- 查询函数 ---------- */

export async function listFriends(): Promise<Friend[]> {
  const rows = await prisma.friend.findMany({
    where: { published: true },
    orderBy: [{ order: "desc" }, { createdAt: "asc" }],
  });
  return rows.map(decode);
}

export async function getFriend(slug: string): Promise<Friend | null> {
  const row = await prisma.friend.findUnique({ where: { slug } });
  return row ? decode(row) : null;
}

export interface FriendInput {
  slug?: string;
  nickname: string;
  avatarUrl?: string | null;
  tagline?: string;
  bio?: string;
  tags?: string[] | string;
  links?: FriendLink[];
  photos?: string[];
  douyin?: string | null;
  douyinImage?: string | null;
  accent?: string;
  published?: boolean;
  order?: number;
}

export async function createFriend(input: FriendInput): Promise<Friend> {
  const row = await prisma.friend.create({
    data: {
      slug: input.slug ?? slugify(input.nickname),
      nickname: input.nickname,
      avatarUrl: input.avatarUrl ?? null,
      tagline: input.tagline ?? "",
      bio: input.bio ?? "",
      tags: Array.isArray(input.tags) ? input.tags.join(",") : (input.tags ?? ""),
      links: JSON.stringify(input.links ?? []),
      photos: JSON.stringify(input.photos ?? []),
      douyin: input.douyin || null,
      douyinImage: input.douyinImage || null,
      accent: input.accent ?? "#fef3c7",
      published: input.published ?? true,
      order: input.order ?? 0,
    },
  });
  return decode(row);
}

export async function updateFriend(
  id: string,
  input: Partial<FriendInput>
): Promise<Friend> {
  const data: any = {};
  if (input.slug !== undefined) data.slug = input.slug;
  if (input.nickname !== undefined) data.nickname = input.nickname;
  if (input.avatarUrl !== undefined) data.avatarUrl = input.avatarUrl;
  if (input.tagline !== undefined) data.tagline = input.tagline;
  if (input.bio !== undefined) data.bio = input.bio;
  if (input.tags !== undefined)
    data.tags = Array.isArray(input.tags) ? input.tags.join(",") : input.tags;
  if (input.links !== undefined) data.links = JSON.stringify(input.links);
  if (input.photos !== undefined) data.photos = JSON.stringify(input.photos);
  if (input.douyin !== undefined) data.douyin = input.douyin || null;
  if (input.douyinImage !== undefined) data.douyinImage = input.douyinImage || null;
  if (input.accent !== undefined) data.accent = input.accent;
  if (input.published !== undefined) data.published = input.published;
  if (input.order !== undefined) data.order = input.order;

  const row = await prisma.friend.update({ where: { id }, data });
  return decode(row);
}

export async function deleteFriend(id: string): Promise<void> {
  await prisma.friend.delete({ where: { id } });
}

/* ---------- 工具 ---------- */

export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w一-龥-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `f-${Date.now().toString(36)}`;
}
