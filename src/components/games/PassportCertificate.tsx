"use client";

import React, { useRef } from "react";
import { Award, Download, RotateCcw } from "lucide-react";
import { ALL_STOPS, TOTAL_GAMES_COUNT, TOTAL_STOPS_COUNT } from "@/data/communities";
import { useGuide } from "@/context/GuideContext";

const GAMES_META = [
  { id: "leopard-cat", name: "石虎保育小博士", emoji: "🐆" },
  { id: "kudzu-craft", name: "野根變黃金達人", emoji: "🌿" },
  { id: "tide-sim", name: "潮汐生態觀察師", emoji: "🦀" },
  { id: "temple-mystery", name: "德勝宮文化達人", emoji: "🏮" },
];

export default function PassportCertificate() {
  const {
    stampedStops,
    completedGames,
    visitorName,
    setVisitorName,
    resetProgress,
  } = useGuide();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  function downloadCertificate() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1200;
    const h = 840;
    canvas.width = w;
    canvas.height = h;

    // Cream Background
    ctx.fillStyle = "#FAF7F0";
    ctx.fillRect(0, 0, w, h);

    // Ornate Border
    ctx.strokeStyle = "#1E6B52";
    ctx.lineWidth = 18;
    ctx.strokeRect(32, 32, w - 64, h - 64);
    ctx.strokeStyle = "#E69F38";
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, w - 112, h - 112);

    // Header Title
    ctx.fillStyle = "#1E6B52";
    ctx.font = "bold 26px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      "育達科技大學教育部第四期 USR 計畫《食尚慢活・銀造健康》",
      w / 2,
      140
    );

    ctx.fillStyle = "#C86D3B";
    ctx.font = "bold 54px serif";
    ctx.fillText("苗栗幸福山城・山海探索證書", w / 2, 225);

    ctx.fillStyle = "#4A524D";
    ctx.font = "28px sans-serif";
    ctx.fillText("茲證明探索家", w / 2, 315);

    ctx.fillStyle = "#1F352C";
    ctx.font = "bold 62px serif";
    ctx.fillText(visitorName.trim() || "苗栗慢活旅人", w / 2, 405);

    ctx.strokeStyle = "#C86D3B";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 220, 428);
    ctx.lineTo(w / 2 + 220, 428);
    ctx.stroke();

    ctx.fillStyle = "#3B423E";
    ctx.font = "26px sans-serif";
    ctx.fillText(
      `已深入走讀「銅鑼竹森社區」與「竹南塭內社區」`,
      w / 2,
      500
    );
    ctx.fillText(
      `收集 ${stampedStops.length} / ${TOTAL_STOPS_COUNT} 枚導覽徽章 ・ 通關 ${completedGames.length} / ${TOTAL_GAMES_COUNT} 款互動遊戲`,
      w / 2,
      550
    );

    // Badge stamps line
    ctx.font = "34px sans-serif";
    const earnedEmojis = ALL_STOPS.filter((s) => stampedStops.includes(s.id))
      .map((s) => s.badge.emoji)
      .slice(0, 14)
      .join(" ");
    if (earnedEmojis) {
      ctx.fillText(earnedEmojis, w / 2, 635);
    }

    // Footer Date
    const today = new Date().toLocaleDateString("zh-TW");
    ctx.fillStyle = "#6B726E";
    ctx.font = "22px sans-serif";
    ctx.fillText(`頒發日期：${today}`, w / 2, 725);
    ctx.fillText("銅鑼竹森生態客庄 × 竹南塭內濕地漁村", w / 2, 760);

    const link = document.createElement("a");
    link.download = `苗栗山海探索證書_${visitorName.trim() || "旅人"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <section
      id="passport"
      className="scroll-mt-24 rounded-3xl border border-amber-300 bg-gradient-to-br from-[#FFFDF7] to-[#FAF1DF] p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-200/80 px-3 py-1 text-xs font-extrabold text-amber-950">
            <Award className="h-4 w-4 text-amber-700" />
            山海慢活數位集章護照
          </div>
          <h2 className="text-2xl font-extrabold text-stone-900">
            我的徽章：{stampedStops.length} / {TOTAL_STOPS_COUNT} 站・遊戲獎盃：{completedGames.length} / {TOTAL_GAMES_COUNT} 款
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            收聽各站語音導覽或完成遊戲即可自動點亮徽章（進度保存在您的瀏覽器中）。
          </p>
        </div>

        <button
          type="button"
          onClick={resetProgress}
          className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-600 hover:bg-stone-100 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 重設紀錄
        </button>
      </div>

      {/* 14 Stop Badges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
        {ALL_STOPS.map((stop) => {
          const got = stampedStops.includes(stop.id);
          return (
            <div
              key={stop.id}
              className={`rounded-2xl border p-3 text-center transition ${
                got
                  ? "border-amber-400 bg-white shadow-xs scale-[1.02]"
                  : "border-dashed border-stone-300 bg-stone-100/70 opacity-60 grayscale"
              }`}
            >
              <div className="text-2xl">{stop.badge.emoji}</div>
              <div className="mt-1 text-[11px] font-extrabold text-stone-900 leading-tight">
                {stop.badge.name}
              </div>
              <div className="mt-0.5 text-[10px] text-stone-500">
                {stop.community === "zhusen" ? "竹森" : "塭內"} #{stop.order}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4 Game Trophies */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {GAMES_META.map((g) => {
          const got = completedGames.includes(g.id);
          return (
            <div
              key={g.id}
              className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 ${
                got
                  ? "border-emerald-400 bg-emerald-50 text-emerald-950"
                  : "border-dashed border-stone-300 bg-white/70 text-stone-400"
              }`}
            >
              <span className="text-xl">{got ? g.emoji : "🔒"}</span>
              <span className="text-xs font-extrabold">{g.name}</span>
            </div>
          );
        })}
      </div>

      {/* Certificate Export */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <input
          type="text"
          value={visitorName}
          onChange={(e) => setVisitorName(e.target.value)}
          placeholder="輸入您的姓名（印在探索證書上）"
          className="flex-1 rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium focus:border-[#1E6B52] focus:outline-none"
        />
        <button
          type="button"
          onClick={downloadCertificate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E6B52] px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-[#165440] cursor-pointer shrink-0"
        >
          <Download className="h-4 w-4" />
          下載專屬探索證書 PNG
        </button>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </section>
  );
}
