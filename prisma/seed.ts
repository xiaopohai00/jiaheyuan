import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * 模板占位朋友：你后续会把真实资料给我，我会用同一模板填上。
 * 这里故意放几位风格迥异的样本，用来验证卡片布局、标签、链接的展示。
 */
const TEMPLATE_FRIENDS = [
  {
    slug: "momo",
    nickname: "莫莫",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=momo&backgroundColor=ffd5dc",
    tagline: "咖啡因驱动的像素炼金术士 ✨",
    bio: "莫莫可以对着一个渐变调参数调一整天，然后告诉你「差了点灵魂」。凌晨三点在群里发「我改好了.jpg」，附一张你其实分不出版本 12 和版本 13 的截图。养了一只叫「像素」的猫，猫的名字才是真正的像素。",
    tags: "UI 强迫症,pixel-art,猫奴,凌晨型创作者",
    links: [
      { label: "小红书", url: "https://www.xiaohongshu.com", icon: "palette" },
      { label: "Bilibili", url: "https://www.bilibili.com", icon: "video" },
    ],
    photos: [
      "https://picsum.photos/seed/momo1/800/600",
      "https://picsum.photos/seed/momo2/800/800",
      "https://picsum.photos/seed/momo3/600/800",
      "https://picsum.photos/seed/momo4/800/600",
      "https://picsum.photos/seed/momo5/800/800",
      "https://picsum.photos/seed/momo6/600/800",
    ],
    accent: "#ffdde7",
    order: 10,
  },
  {
    slug: "yanyan",
    nickname: "言言",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=yanyan&backgroundColor=c0e8f9",
    tagline: "用 Excel 谋生，用人生写诗的文科生 📖",
    bio: "言言能把一场流水账写成微型小说。PPT 做得看起来像 MV。她的读书笔记比正文还厚，能从《百年孤独》聊到楼下早餐店大叔为什么总给她多打一个蛋。",
    tags: "中文系,ppt 诗人,深夜朋友圈,煎蛋学",
    links: [
      { label: "豆瓣", url: "https://www.douban.com", icon: "book" },
    ],
    photos: [
      "https://picsum.photos/seed/yanyan1/800/600",
      "https://picsum.photos/seed/yanyan2/600/800",
      "https://picsum.photos/seed/yanyan3/800/800",
    ],
    accent: "#d6f5e3",
    order: 20,
  },
  {
    slug: "dodo",
    nickname: "豆豆",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=dodo&backgroundColor=e8f5e9",
    tagline: "用焊枪和鸡汤把电路板点亮的工程师 🔧",
    bio: "豆豆能在10 分钟内告诉你一块板子为什么不工作，然后花 40 分钟讲到「要不要先喝杯茶」。工作台永远有一堆未开封的电阻，抽屉里有三年前买的、预计「某天有用」的杜邦线。",
    tags: "嵌入式,焊台哲学家,diy,杜邦线囤积症",
    links: [
      { label: "GitHub", url: "https://github.com", icon: "code" },
    ],
    photos: [
      "https://picsum.photos/seed/dodo1/800/600",
      "https://picsum.photos/seed/dodo2/800/800",
      "https://picsum.photos/seed/dodo3/600/800",
      "https://picsum.photos/seed/dodo4/800/600",
    ],
    accent: "#c7e3ff",
    order: 30,
  },
  {
    slug: "xiaoxi",
    nickname: "小溪",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=xiaoxi&backgroundColor=f3e5f5",
    tagline: "羽毛球拍比自拍杆用得更多的数据分析师 🏸",
    bio: "小溪用 Python 处理人生——早晨的咖啡要不要加糖这种决策，她居然会跑一个蒙特卡洛模拟。打羽毛球时扣杀特别凶，但事后会问对手有没有打到手指。",
    tags: "python,蒙特卡洛人,羽毛球,温柔地凶",
    links: [
      { label: "Bilibili", url: "https://www.bilibili.com", icon: "video" },
      { label: "小红书", url: "https://www.xiaohongshu.com", icon: "palette" },
    ],
    photos: [
      "https://picsum.photos/seed/xiaoxi1/600/800",
      "https://picsum.photos/seed/xiaoxi2/800/600",
      "https://picsum.photos/seed/xiaoxi3/800/800",
      "https://picsum.photos/seed/xiaoxi4/600/800",
      "https://picsum.photos/seed/xiaoxi5/800/600",
    ],
    accent: "#e3d4ff",
    order: 40,
  },
];

async function main() {
  // 清空旧数据（开发阶段方便重置）
  await prisma.friend.deleteMany();

  for (const f of TEMPLATE_FRIENDS) {
    await prisma.friend.create({
      data: {
        ...f,
        links: JSON.stringify((f as any).links ?? []),
        photos: JSON.stringify((f as any).photos ?? []),
      },
    });
    console.log(`✔ created friend: ${f.slug} (${f.nickname})`);
  }

  console.log(`\n✅ 已写入 ${TEMPLATE_FRIENDS.length} 位模板朋友。`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
