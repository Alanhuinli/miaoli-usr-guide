import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import LeopardCatGame from "@/components/games/LeopardCatGame";
import KudzuCraftGame from "@/components/games/KudzuCraftGame";
import TideSimulatorGame from "@/components/games/TideSimulatorGame";
import TempleMysteryGame from "@/components/games/TempleMysteryGame";
import PassportCertificate from "@/components/games/PassportCertificate";

export const metadata: Metadata = {
  title: "山海互動遊戲區 & 數位集章護照｜苗栗山海雙城動態導覽",
  description:
    "石虎辨識、葛根與薑黃工序配對、漲退潮生態模擬器、德勝宮神蹟解謎與探索證書下載。",
};

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8 pb-16">
      <section className="rounded-3xl bg-gradient-to-r from-[#C86D3B] via-[#D9921E] to-[#1A6E8E] p-6 sm:p-8 text-white shadow-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs font-bold text-white/90 hover:text-white mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> 返回雙城首頁
        </Link>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xs">
            <Gamepad2 className="h-6 w-6 text-amber-200" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              山海互動遊戲區 & 數位集章護照
            </h1>
            <p className="text-xs sm:text-sm text-white/90 mt-1">
              親子共玩、學生暖身、長輩動腦！完成 4 款遊戲＋聆聽導覽集章，即可下載專屬「苗栗幸福山城探索證書」。
            </p>
          </div>
        </div>
      </section>

      <div className="space-y-6">
        <LeopardCatGame />
        <KudzuCraftGame />
        <TideSimulatorGame />
        <TempleMysteryGame />
      </div>

      <PassportCertificate />
    </div>
  );
}
