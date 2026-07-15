"use client";

import type { Friend, FriendLink } from "@/lib/db";
import clsx from "clsx";
import { compressImage } from "@/lib/image";
import { PALETTE, Avatar } from "@/components/ui";
import { useState } from "react";

/** 服务端表单的客户端入口：渲染 + 提供动态链接编辑器 */
export function FriendFormClient({
  type,
  friend,
  action,
  id,
}: {
  type: "create" | "edit";
  friend?: Friend | null;
  action: (fd: FormData) => Promise<any>;
  id?: string;
}) {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    friend?.avatarUrl ?? null
  );
  const [douyinImagePreview, setDouyinImagePreview] = useState<string | null>(
    friend?.douyinImage ?? null
  );

  // 把选中的本地图片转成 data URL 显示并填入隐藏 input
  const onPickFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      alert("图片请控制在 8 MB 以内");
      return;
    }
    try {
      const url = await compressImage(file);
      setAvatarPreview(url);
      const hidden = e.target.form?.querySelector(
        'input[name="avatar_url"]'
      ) as HTMLInputElement | null;
      if (hidden) hidden.value = url;
    } catch (err) {
      alert("图片处理失败：" + (err instanceof Error ? err.message : "未知错误"));
    }
  };

  const onPickDouyinImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      alert("图片请控制在 8 MB 以内");
      return;
    }
    try {
      const url = await compressImage(file);
      setDouyinImagePreview(url);
      const hidden = e.target.form?.querySelector(
        'input[name="douyinImage"]'
      ) as HTMLInputElement | null;
      if (hidden) hidden.value = url;
    } catch (err) {
      alert("图片处理失败：" + (err instanceof Error ? err.message : "未知错误"));
    }
  };

  return (
    <form action={action} className="grid gap-6">
      {/* 昵称 */}
      <FieldGroup label="昵称 *">
        <input
          name="nickname"
          defaultValue={friend?.nickname ?? ""}
          required
          placeholder="例如：莫莫"
          className="sketch-input"
        />
      </FieldGroup>

      <div className="grid gap-4 md:grid-cols-2">
        <FieldGroup label="URL slug（可选，留空自动派生）">
          <input
            name="slug"
            defaultValue={friend?.slug ?? ""}
            placeholder="例如：momo"
            className="sketch-input"
          />
        </FieldGroup>
        <FieldGroup label="头像">
          <div className="flex items-center gap-3">
            <Avatar name={friend?.nickname ?? "?"} accent="#fef3c7" avatarUrl={avatarPreview} size={56} />
            <div className="flex-1 space-y-2">
              <input
                name="avatar_url"
                defaultValue={friend?.avatarUrl ?? ""}
                placeholder="https://… 留空则显示首字母"
                className="sketch-input"
                onChange={(e) => setAvatarPreview(e.target.value || null)}
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-dashed border-sketch bg-paper-2 px-3 py-1 font-display text-sm text-ink-soft shadow-sticker transition-transform hover:-rotate-1">
                <span>📎 上传本地图片</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onPickFile}
                />
              </label>
            </div>
          </div>
        </FieldGroup>
      </div>

      <FieldGroup label="抖音主页链接（粘贴抖音个人主页的完整网址，点击资料页会直接跳转）">
        <input
          name="douyin"
          defaultValue={friend?.douyin ?? ""}
          placeholder="https://www.douyin.com/user/MS4wLjABAAAA..."
          className="sketch-input"
        />
      </FieldGroup>

      <FieldGroup label="抖音主页截图（手机框里显示的真实截图，可留空）">
        <div className="flex items-center gap-3">
          {friend?.douyinImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={friend.douyinImage} alt="" className="h-16 w-auto rounded-sm border-2 border-sketch object-cover" />
          )}
          <div className="flex-1 space-y-2">
            <input
              name="douyinImage"
              defaultValue={friend?.douyinImage ?? ""}
              placeholder="https://… 图片地址，或点击下方上传"
              className="sketch-input"
              onChange={(e) => setDouyinImagePreview(e.target.value || null)}
            />
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-dashed border-sketch bg-paper-2 px-3 py-1 font-display text-sm text-ink-soft shadow-sticker transition-transform hover:-rotate-1">
              <span>📎 上传截图</span>
              <input type="file" accept="image/*" className="hidden" onChange={onPickDouyinImage} />
            </label>
          </div>
        </div>
      </FieldGroup>

      <FieldGroup label="一句话介绍 *">
        <textarea
          name="tagline"
          rows={2}
          required
          defaultValue={friend?.tagline ?? ""}
          placeholder="例如：咖啡因驱动的像素炼金术士 ✨"
          className="sketch-input resize-none"
        />
      </FieldGroup>

      <FieldGroup label="长文介绍">
        <textarea
          name="bio"
          rows={5}
          defaultValue={friend?.bio ?? ""}
          placeholder="关于这个朋友的故事、怪癖、口头禅…"
          className="sketch-input resize-none"
        />
      </FieldGroup>

      <FieldGroup label="性格标签（逗号分隔）">
        <input
          name="tags"
          defaultValue={friend?.tags.join(", ") ?? ""}
          placeholder="例如：ESFP,猫奴,像素艺术家"
          className="sketch-input"
        />
      </FieldGroup>

      <fieldset className="grid gap-3 rounded-sm border-2 border-dashed border-sketch/60 p-4">
        <legend className="px-2 font-display text-sm text-ink-soft">
          社交链接
        </legend>
        <LinkEditor links={friend?.links ?? []} />
      </fieldset>

      <fieldset className="grid gap-3 rounded-sm border-2 border-dashed border-sketch/60 p-4">
        <legend className="px-2 font-display text-sm text-ink-soft">
          照片（资料页照片墙展示）
        </legend>
        <PhotoEditor photos={friend?.photos ?? []} />
      </fieldset>

      <div className="grid gap-4 md:grid-cols-3">
        <FieldGroup label="卡片主色">
          <ColorPickerEditor accent={friend?.accent ?? "#fef3c7"} />
        </FieldGroup>
        <FieldGroup label="排序权重（越大越前）">
          <input
            name="order"
            type="number"
            defaultValue={friend?.order ?? 0}
            className="sketch-input"
          />
        </FieldGroup>
        <FieldGroup label="状态">
          <label className="inline-flex items-center gap-2 rounded-full border-2 border-sketch bg-paper-2 px-3 py-2">
            <input
              type="checkbox"
              name="published"
              defaultChecked={friend?.published ?? true}
              className="h-4 w-4"
            />
            <span className="font-display">已上线（公开）</span>
          </label>
        </FieldGroup>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="sketch-border rounded-full bg-sticker-sun px-6 py-2 font-display text-base shadow-sticker active:scale-95"
        >
          {type === "create" ? "＋ 添加朋友" : "💾 保存改动"}
        </button>
        {type === "edit" && (
          <a
            href="/admin"
            className="rounded-full border-2 border-sketch bg-paper-2 px-6 py-2 font-display text-base shadow-sticker hover:bg-sticker-lilac"
          >
            取消
          </a>
        )}
      </div>
    </form>
  );
}

function ColorPickerEditor({ accent }: { accent: string }) {
  const [color, setColor] = useState(accent);
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        name="accent"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="h-10 w-12 cursor-pointer rounded border-2 border-sketch bg-transparent"
      />
      <div className="flex flex-wrap gap-2">
        {PALETTE.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setColor(c)}
            className="sketch-border h-8 w-8 rounded-full"
            style={{
              backgroundColor: c,
              outline: color.toLowerCase() === c ? "2px solid #2b2118" : "none",
              outlineOffset: 2,
            }}
            aria-label={`选色 ${c}`}
          />
        ))}
      </div>
    </div>
  );
}

function FieldGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block font-display text-sm text-ink-soft">
        {label}
      </span>
      {children}
    </label>
  );
}

function PhotoEditor({ photos }: { photos: string[] }) {
  const seed: string[] = photos.length > 0 ? [...photos] : [""];
  const [items, setItems] = useState<string[]>(seed);

  const setItem = (i: number, v: string) =>
    setItems((arr) => arr.map((it, idx) => (idx === i ? v : it)));
  const remove = (i: number) =>
    setItems((arr) => (arr.length <= 1 ? arr : arr.filter((_, idx) => idx !== i)));
  const add = () => setItems((arr) => [...arr, ""]);

  // 本地图片转 data URL 并填入对应行
  const onPickFile = (i: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("图片请控制在 2 MB 以内");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setItems((arr) => arr.map((it, idx) => (idx === i ? String(reader.result) : it)));
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      {items.map((url, i) => (
        <div key={i} className="grid grid-cols-12 items-center gap-2 rounded-sm bg-paper/50 p-2">
          <div className="col-span-9">
            <input
              name="photo_url[]"
              aria-label="照片地址"
              placeholder="https://… 或点击右侧上传本地图片"
              value={url}
              onChange={(e) => setItem(i, e.target.value)}
              className="sketch-input"
            />
          </div>
          <label className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-1 rounded-full border-2 border-dashed border-sketch bg-paper-2 px-2 py-1.5 font-display text-xs text-ink-soft shadow-sticker transition-transform hover:-rotate-1">
            <span>📎 上传</span>
            <input type="file" accept="image/*" className="hidden" onChange={onPickFile(i)} />
          </label>
          <button
            type="button"
            onClick={() => remove(i)}
            className="col-span-1 rounded-full border-2 border-sketch bg-sticker-pink px-2 py-1 text-sm"
            aria-label="删除照片"
          >
            ✕
          </button>
          {url.trim() && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="col-span-12 mt-1 h-20 w-auto rounded-sm border-2 border-sketch object-cover" />
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="rounded-full border-2 border-dashed border-sketch px-3 py-1 font-display text-sm hover:bg-sticker-mint"
      >
        ＋ 再加一张
      </button>
    </div>
  );
}

function LinkEditor({ links }: { links: FriendLink[] }) {
  const seed: FriendLink[] = links.length > 0 ? [...links] : [{ label: "", url: "", icon: "link" }];
  const [items, setItems] = useState<FriendLink[]>(seed);

  const setItem = (i: number, patch: Partial<FriendLink>) =>
    setItems((arr) => arr.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  const remove = (i: number) =>
    setItems((arr) => (arr.length <= 1 ? arr : arr.filter((_, idx) => idx !== i)));
  const add = () =>
    setItems((arr) => [...arr, { label: "", url: "", icon: "link" }]);

  const ICONS: { v: string; l: string }[] = [
    { v: "link", l: "🔗 通用" },
    { v: "bilibili", l: "📺 bilibili" },
    { v: "video", l: "🎬 视频" },
    { v: "github", l: "<> GitHub" },
    { v: "code", l: "</> 代码" },
    { v: "palette", l: "🎨 创作" },
    { v: "book", l: "📖 文字" },
    { v: "music", l: "🎵 音乐" },
  ];

  return (
    <div className="space-y-2">
      {items.map((it, i) => {
        const hasUrl = it.url.trim().length > 0;
        return (
          <div key={i} className="grid grid-cols-12 items-start gap-2 rounded-sm bg-paper/50 p-2">
            <div className="col-span-5">
              <input
                name="link_label[]"
                aria-label="链接显示名"
                placeholder="显示名"
                value={it.label}
                onChange={(e) => setItem(i, { label: e.target.value })}
                className="sketch-input"
              />
            </div>
            <div className="col-span-5">
              <input
                name="link_url[]"
                aria-label="链接地址"
                placeholder="https://..."
                value={it.url}
                onChange={(e) => setItem(i, { url: e.target.value })}
                className="sketch-input"
              />
            </div>
            <div className="col-span-1">
              <select
                name="link_icon[]"
                aria-label="链接图标"
                value={it.icon ?? "link"}
                onChange={(e) => setItem(i, { icon: e.target.value || "link" })}
                className="sketch-input text-sm"
              >
                {ICONS.map((ic) => (
                  <option key={ic.v} value={ic.v}>
                    {ic.l}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => remove(i)}
              className="col-span-1 rounded-full border-2 border-sketch bg-sticker-pink px-2 py-1 text-sm"
              aria-label="删除链接"
            >
              ✕
            </button>
            {hasUrl && (
              <a
                href={it.url}
                target="_blank"
                rel="noreferrer"
                className="col-span-12 truncate text-xs text-ink-soft underline"
              >
                ↗ 调试：{it.url}
              </a>
            )}
          </div>
        );
      })}
      <button
        type="button"
        onClick={add}
        className="rounded-full border-2 border-dashed border-sketch px-3 py-1 font-display text-sm hover:bg-sticker-mint"
      >
        ＋ 再加一条
      </button>
    </div>
  );
}
