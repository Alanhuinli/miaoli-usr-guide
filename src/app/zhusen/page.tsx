import type { Metadata } from "next";
import { COMMUNITIES } from "@/data/communities";
import CommunityGuideClient from "@/components/CommunityGuideClient";

export const metadata: Metadata = {
  title: "銅鑼竹森社區動態導覽｜石虎 × 水岸 × 龍貓伯公 × 客家慢活",
  description:
    "苗栗縣銅鑼鄉竹森社區 7 大導覽標的互動地圖與台灣真人口吻語音解說（育達 USR 第四期）。",
};

export default function ZhusenPage() {
  return <CommunityGuideClient community={COMMUNITIES.zhusen} />;
}
