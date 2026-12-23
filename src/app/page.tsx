"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Compass,
  Gamepad2,
  Headphones,
  MapPin,
  Mountain,
  Sparkles,
  Users,
  Waves,
} from "lucide-react";
import { COMMUNITIES, TOTAL_GAMES_COUNT, TOTAL_STOPS_COUNT } from "@/data/communities";
import { useGuide } from "@/context/GuideContext";

export default function HomePage() {
  const { stampedStops, completedGames } = useGuide();
  const zhusenStamped = COMMUNITIES.zhusen.stops.filter((s) =>
    stampedStops.includes(s.id)
  ).length;
  const wenneiStamped = COMMUNITIES.wennei.stops.filter((s) =>
    stampedStops.includes(s.id)
  ).length;

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1C5E48] via-[#1F6A62] to-[#1A6E8E] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold backdrop-blur-xs border border-white/20">
                <img
                  src="/ydu-logo.png"
                  alt="育達科技大學"
                  className="h-5 w-5 rounded-full bg-white p-0.5 object-contain"
                />
                教育部第四期（114–116年）大學社會責任實踐計畫 USR
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
                食尚慢活・銀造健康
                <span className="mt-1 block text-amber-300 text-2xl sm:text-4xl">
                  共創苗栗幸福山城｜山海雙城動態導覽
                </span>
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-emerald-50 max-w-2xl">
                串聯<strong>銅鑼竹森社區（山城生態客庄）</strong>與
                <strong>竹南塭內社區（濱海濕地漁村）</strong>
                共 14 大深度導覽標的！提供<strong>台灣真人口吻語音導覽</strong>、繪本風動態互動地圖、親子生態小遊戲、樂齡大字友善模式與導覽員培訓工具箱。
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/zhusen"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C86D3B] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#b55e30] hover:scale-[1.02]"
                >
                  <Mountain className="h-4 w-4" />
                  走讀銅鑼竹森（7 站）
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/wennei"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#1A6E8E] shadow-lg transition hover:bg-sky-50 hover:scale-[1.02]"
                >
                  <Waves className="h-4 w-4" />
                  漫步竹南塭內（7 站）
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Progress & Quick Highlights */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-md space-y-5 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-extrabold text-amber-300">
                    <Award className="h-5 w-5" />
                    山海慢活探索護照
                  </div>
                  <Link
                    href="/games#passport"
                    className="text-xs font-bold underline underline-offset-4 text-white hover:text-amber-200"
                  >
                    檢視證書
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-2xl bg-black/20 p-3.5">
                    <div className="text-2xl font-extrabold text-amber-300">
                      {stampedStops.length}/{TOTAL_STOPS_COUNT}
                    </div>
                    <div className="text-xs text-emerald-50">已集章導覽站</div>
                  </div>
                  <div className="rounded-2xl bg-black/20 p-3.5">
                    <div className="text-2xl font-extrabold text-amber-300">
                      {completedGames.length}/{TOTAL_GAMES_COUNT}
                    </div>
                    <div className="text-xs text-emerald-50">已通關互動遊戲</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link
                    href="/games"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2.5 font-extrabold text-stone-950 hover:bg-amber-300 transition"
                  >
                    <Gamepad2 className="h-4 w-4" /> 進入遊戲區
                  </Link>
                  <Link
                    href="/training"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-white/20 px-3 py-2.5 font-bold text-white hover:bg-white/30 transition"
                  >
                    <BookOpenCheck className="h-4 w-4" /> 導覽員培訓
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Community Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-900">
            <Compass className="h-3.5 w-3.5" />
            選擇您的慢活探索路線（各有獨立立牌 QR Code 網址）
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            一山一海・兩座充滿故事的苗栗社區
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Zhusen Card */}
          <div className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm hover:shadow-xl transition flex flex-col">
            <div className="relative h-64 overflow-hidden bg-[#DCEAD0]">
              <img
                src="/images/banner-zhusen.jpg"
                alt="銅鑼竹森社區導覽解說地圖立牌"
                className="w-full h-full object-cover object-center transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="rounded-full bg-[#1E6B52] px-3 py-1 text-xs font-bold">
                  山城生態客庄｜親切女聲導覽（曉臻）
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">
                  銅鑼竹森社區（7 大標的）
                </h3>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="text-sm text-stone-600 leading-relaxed">
                  {COMMUNITIES.zhusen.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {COMMUNITIES.zhusen.stops.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-900"
                    >
                      {s.badge.emoji} {s.title.split("｜")[0]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                <span className="text-xs font-bold text-stone-500">
                  已集章 {zhusenStamped} / 7 站
                </span>
                <Link
                  href="/zhusen"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1E6B52] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#165440] transition"
                >
                  開始竹森導覽 <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Wennei Card */}
          <div className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm hover:shadow-xl transition flex flex-col">
            <div className="relative h-64 overflow-hidden bg-[#CFE6F0]">
              <img
                src="/images/banner-wennei.jpg"
                alt="竹南塭內社區導覽解說地圖立牌"
                className="w-full h-full object-cover object-center transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="rounded-full bg-[#1A6E8E] px-3 py-1 text-xs font-bold">
                  濱海濕地漁村｜溫柔女聲導覽（曉雨）
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">
                  竹南塭內社區（7 大標的）
                </h3>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="text-sm text-stone-600 leading-relaxed">
                  {COMMUNITIES.wennei.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {COMMUNITIES.wennei.stops.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-1 text-[11px] font-bold text-sky-900"
                    >
                      {s.badge.emoji} {s.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                <span className="text-xs font-bold text-stone-500">
                  已集章 {wenneiStamped} / 7 站
                </span>
                <Link
                  href="/wennei"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1A6E8E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#145873] transition"
                >
                  開始塭內導覽 <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Headphones,
              title: "真人口吻語音導覽",
              desc: "14 站專屬台灣神經網路語音（竹森曉臻、塭內曉雨雙聲線），支援逐句同步字幕高亮、0.85x 銀髮慢速與全線連播。",
              color: "#1E6B52",
            },
            {
              icon: MapPin,
              title: "手繪動態互動地圖",
              desc: "流動溪水、潮汐、招潮蟹揮螯與紫斑蝶微動畫，點選地標即時解說並一鍵開啟 Google Maps 導航。",
              color: "#C86D3B",
            },
            {
              icon: Gamepad2,
              title: "4 款生態文化小遊戲",
              desc: "石虎特徵找茬、葛根工序排序、漲退潮模擬器與德勝宮搓豬母圓，通關還能下載專屬探索證書。",
              color: "#1A6E8E",
            },
            {
              icon: Users,
              title: "銀造健康 × 培訓工具",
              desc: "右上角一鍵切換樂齡大字模式；內建雙社區 100 分實地演練評量表、帶團檢核清單與 AI 隨身導覽員。",
              color: "#B88435",
            },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs space-y-2.5"
            >
              <div
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: color }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-extrabold text-stone-900">{title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-600">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-3xl border border-amber-300 bg-gradient-to-r from-amber-50 to-emerald-50 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E6B52]">
              <Sparkles className="h-4 w-4 text-amber-600" />
              想挑戰集滿 14 枚徽章＋下載個人專屬探索證書嗎？
            </div>
            <h3 className="text-xl font-extrabold text-stone-900">
              立刻前往「山海互動遊戲區」邊玩邊學！
            </h3>
          </div>
          <Link
            href="/games"
            className="inline-flex items-center gap-2 rounded-full bg-[#C86D3B] px-6 py-3 text-sm font-bold text-white shadow hover:bg-[#b55e30] shrink-0"
          >
            <Gamepad2 className="h-4 w-4" />
            前往遊戲與護照
          </Link>
        </div>
      </section>
    </div>
  );
}
