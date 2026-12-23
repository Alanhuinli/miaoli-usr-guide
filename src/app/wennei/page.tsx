import type { Metadata } from "next";
import { COMMUNITIES } from "@/data/communities";
import CommunityGuideClient from "@/components/CommunityGuideClient";

export const metadata: Metadata = {
  title: "竹南塭內社區動態導覽｜官義渡 × 紅樹林 × 招潮蟹 × 德勝宮",
  description:
    "苗栗縣竹南鎮塭內社區 7 大導覽標的互動地圖與台灣真人口吻語音解說（育達 USR 第四期）。",
};

export default function WenneiPage() {
  return <CommunityGuideClient community={COMMUNITIES.wennei} />;
}
