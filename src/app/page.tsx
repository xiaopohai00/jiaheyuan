import { listFriends } from "@/lib/db";
import { SmoothScroll } from "@/components/SmoothScroll";
import { HeroBlock } from "@/components/HeroBlock";
import { FriendsBlock } from "@/components/FriendsBlock";
import { AboutBlock } from "@/components/AboutBlock";
import { Highlight } from "@/components/Stickers";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const friends = await listFriends();

  const intro = (
    <p className="mt-6 max-w-md text-center font-display text-2xl leading-relaxed text-ink-soft md:text-3xl">
      把一路遇见的、
      <Highlight color="#ffdde7">闪闪发光</Highlight>
      的朋友们，手绘收藏在这里的小屋 ✿
    </p>
  );

  return (
    <SmoothScroll>
      <HeroBlock intro={intro} />
      <FriendsBlock friends={friends} />
      <AboutBlock />
    </SmoothScroll>
  );
}
