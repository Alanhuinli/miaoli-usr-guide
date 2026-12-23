"use client";

import React, { useState } from "react";
import { CheckCircle2, Waves } from "lucide-react";
import { useGuide } from "@/context/GuideContext";

export default function TideSimulatorGame() {
  const { completeGame, isGameCompleted } = useGuide();
  const [tideLevel, setTideLevel] = useState(80); // 100 = 滿潮, 0 = 退潮露泥灘
  const [visitedLow, setVisitedLow] = useState(false);
  const [quizAns, setQuizAns] = useState<number | null>(null);
  const done = isGameCompleted("tide-sim");

  const isLowTide = tideLevel <= 30;
  const waterY = 235 - tideLevel * 1.1; // Higher tide => smaller Y (covers mudflat)

  function handleSlider(val: number) {
    setTideLevel(val);
    if (val <= 25) {
      setVisitedLow(true);
      if (quizAns === 0) completeGame("tide-sim", "潮汐生態觀察師");
    }
  }

  function handleQuiz(idx: number) {
    setQuizAns(idx);
    if (idx === 0 && visitedLow) {
      completeGame("tide-sim", "潮汐生態觀察師");
    }
  }

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-sky-900">
            竹南塭內遊戲 3
          </span>
          <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-stone-900">
            🦀 「潮汐生態觀察師」漲退潮互動模擬器
          </h3>
          <p className="text-xs sm:text-sm text-stone-600">
            左右拖曳<strong>潮位拉桿</strong>模擬漲潮 ↔ 退潮，找出觀察紅樹林呼吸根與清白招潮蟹的最佳時機！
          </p>
        </div>
        {done && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" /> 已通關
          </span>
        )}
      </div>

      {/* Interactive Cross-section SVG */}
      <div className="rounded-2xl border border-sky-200 overflow-hidden bg-[#D8EEF7]">
        <svg viewBox="0 0 600 250" className="w-full h-auto block">
          {/* Sky */}
          <rect width="600" height="250" fill={isLowTide ? "#FFE8C2" : "#D2ECF7"} />
          {/* Sun */}
          <circle cx="515" cy="52" r="24" fill={isLowTide ? "#F59E0B" : "#FCD34D"} opacity="0.9" />

          {/* Mudflat Slope */}
          <path d="M0 170 Q220 185 600 205 L600 250 L0 250 Z" fill="#9E7E5C" />
          <path d="M0 185 Q240 200 600 218 L600 250 L0 250 Z" fill="#826345" />

          {/* Mangrove Trees & Breathing Roots */}
          <g>
            <path d="M110 180 L95 140 M110 180 L110 130 M110 180 L126 142" stroke="#5D4027" strokeWidth="5" strokeLinecap="round" />
            <circle cx="110" cy="112" r="34" fill="#2E7D54" />
            <circle cx="84" cy="124" r="22" fill="#3C9A6A" />
            <circle cx="136" cy="122" r="22" fill="#3C9A6A" />
            {/* Breathing Roots poking out of mud */}
            {[60, 74, 148, 162, 176, 190].map((rx, i) => (
              <line
                key={i}
                x1={rx}
                y1="190"
                x2={rx}
                y2={i % 2 === 0 ? 162 : 168}
                stroke="#6C4E32"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* Fiddler Crabs + Little Mud Pellets (appear when tide recedes!) */}
          <g
            opacity={isLowTide ? 1 : Math.max(0.08, (60 - tideLevel) / 60)}
            className="transition-opacity duration-300"
          >
            {/* Burrow holes */}
            <ellipse cx="320" cy="196" rx="10" ry="4" fill="#3E2A1A" />
            <ellipse cx="445" cy="204" rx="10" ry="4" fill="#3E2A1A" />
            {/* Mud pellets */}
            {[290, 298, 305, 340, 348, 420, 428, 466].map((px, i) => (
              <circle key={i} cx={px} cy={i % 2 === 0 ? 198 : 204} r="3" fill="#593F27" />
            ))}
            {/* Crab 1 */}
            <g transform="translate(320, 184)">
              <ellipse cx="0" cy="0" rx="15" ry="9" fill="#E8E4DA" stroke="#6E5D4F" strokeWidth="1.5" />
              <g className="animate-crab-wave">
                <ellipse cx="18" cy="-10" rx="12" ry="6.5" fill="#F4A259" stroke="#9B4A1D" strokeWidth="1.5" />
              </g>
              <circle cx="-13" cy="2" rx="4" r="3" fill="#D4C7B5" />
              <line x1="-5" y1="-8" x2="-5" y2="-15" stroke="#333" strokeWidth="1.5" />
              <line x1="5" y1="-8" x2="5" y2="-15" stroke="#333" strokeWidth="1.5" />
            </g>
            {/* Crab 2 */}
            <g transform="translate(445, 192)">
              <ellipse cx="0" cy="0" rx="12" ry="7.5" fill="#D1493B" />
              <g className="animate-crab-wave">
                <ellipse cx="-14" cy="-8" rx="9" ry="5" fill="#F29E4C" />
              </g>
            </g>
          </g>

          {/* Animated Seawater Layer */}
          <rect
            x="0"
            y={waterY}
            width="600"
            height={250 - waterY}
            fill="#1A6E8E"
            opacity="0.72"
            className="transition-all duration-200"
          />
          <line
            x1="0"
            y1={waterY}
            x2="600"
            y2={waterY}
            stroke="#E0F4FC"
            strokeWidth="3.5"
            className="animate-river-flow"
          />

          {/* Status Tag */}
          <g transform="translate(16, 16)">
            <rect width="205" height="36" rx="10" fill="rgba(255,255,255,0.92)" />
            <text x="14" y="23" fontSize="13" fontWeight="800" fill={isLowTide ? "#B45309" : "#1A6E8E"}>
              {isLowTide
                ? "🌅 退潮了！最佳觀察時段"
                : tideLevel >= 65
                  ? "🌊 漲潮中（螃蟹躲在洞裡）"
                  : "⏳ 潮水退卻中…再拉低一點！"}
            </text>
          </g>
        </svg>
      </div>

      {/* Slider Control */}
      <div className="rounded-2xl border border-stone-200 bg-[#FAF7F0] p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-extrabold text-stone-700">
          <span>🌅 乾潮（露泥灘・招潮蟹出現）</span>
          <span className="inline-flex items-center gap-1 text-[#1A6E8E]">
            <Waves className="h-3.5 w-3.5" /> 潮位 {tideLevel}%
          </span>
          <span>🌊 滿潮（淹沒泥灘）</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={tideLevel}
          onChange={(e) => handleSlider(Number(e.target.value))}
          className="w-full h-3 accent-[#1A6E8E] cursor-pointer"
          aria-label="調整潮位高低"
        />
        <p className="text-xs text-stone-600">
          {isLowTide
            ? "✨ 你看到了嗎？紅樹林「呼吸根」露出來呼吸空氣，清白招潮蟹也爬出洞口揮大螯，洞口旁還堆滿覓食留下的「小泥球」！"
            : "把拉桿往左邊拉到 25% 以下，體驗塭內中港溪口的退潮驚喜吧！"}
        </p>
      </div>

      {/* Quick Check */}
      <div className="rounded-2xl border border-stone-200 bg-sky-50/50 p-4 space-y-2.5">
        <div className="text-xs sm:text-sm font-extrabold text-stone-900">
          觀察小考題：清白招潮蟹是用哪一隻螯把泥巴送進嘴裡濾食的？
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {["小螯（大螯負責揮舞求偶與宣示地盤）", "巨無霸大螯（一邊揮一邊挖土吃）"].map(
            (opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleQuiz(idx)}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                  quizAns === idx
                    ? idx === 0
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-rose-500 bg-rose-50 text-rose-700"
                    : "border-stone-200 bg-white text-stone-700 hover:border-sky-400"
                }`}
              >
                {opt}
              </button>
            )
          )}
        </div>
        {quizAns === 0 && !visitedLow && (
          <div className="text-xs font-bold text-amber-800">
            答對囉！再把上方潮位拉到 25% 以下親眼看招潮蟹退潮活動，即可拿獎盃！
          </div>
        )}
      </div>
    </div>
  );
}
