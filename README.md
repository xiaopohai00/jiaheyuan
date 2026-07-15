# 朋友们的个人主页

一个手绘插画风的朋友展示站点，带有丝滑的滚轮/导航栏切换，及后台 CRUD 管理。

## 启动

```bash
pnpm install
pnpm db:push     # 建库
pnpm db:seed     # 写入模板占位数据
pnpm dev         # 启动开发服务器
```

- 首页: http://localhost:3000
- 后台: http://localhost:3000/admin
- Prisma Studio: `pnpm db:studio`

## 目录

- `src/app/page.tsx` —— 首页（Hero + 朋友们画廊）
- `src/app/admin/**` —— 后台 CRUD
- `src/components/**` —— 导航、朋友卡片、手绘装饰、动效包装
- `prisma/schema.prisma` —— 朋友资料的数据模型
