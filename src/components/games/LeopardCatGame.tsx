"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { useGuide } from "@/context/GuideContext";

interface Trait {
  id: string;
  label: string;
  desc: string;
  cx: number;
  cy: number;
}

const TRAITS: Trait[] = [
  {
    id: "forehead",
    label: "額頭雙白線",
    desc: "額頭與眼窩內側有兩條明顯的白色條紋，是石虎最經典的招牌記號！",
    cx: 175,
    cy: 118,
  },
  {
    id: "ears",
    label: "耳背黑底白斑",
    desc: "耳朵圓潤、背面為黑底加上白色斑塊，就像一對「假眼」能嚇退後方天敵！",
    cx: 238,
    cy: 74,
  },
  {
    id: "spots",
    label: "錢幣狀斑點",
    desc: "身上分布棕黑色的錢幣狀圓斑，而不是一般虎斑家貓的條紋喔！",
    cx: 295,
    cy: 192,
  },
];

export default function LeopardCatGame() {
  const { completeGame, isGameCompleted } = useGuide();
  const [found, setFound] = useState<string[]>([]);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const done = isGameCompleted("leopard-cat");

  function handleFind(t: Trait) {
    setFound((prev) => (prev.includes(t.id) ? prev : [...prev, t.id]));
  }

  function handleAnswerQuiz(idx: number) {
    setQuizAnswer(idx);
    if (idx === 1 && found.length === TRAITS.length) {
      completeGame("leopard-cat", "石虎保育小博士");
    }
  }

  function checkAutoComplete(nextFound: string[], nextQuiz: number | null) {
    if (nextFound.length === TRAITS.length && nextQuiz === 1) {
      completeGame("leopard-cat", "石虎保育小博士");
    }
  }

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
            銅鑼竹森遊戲 1
          </span>
          <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-stone-900">
            🐆 石虎 vs. 家貓「火眼金睛」辨識挑戰
          </h3>
          <p className="text-xs sm:text-sm text-stone-600">
            點選下圖中 <strong>3 個發光圓點</strong> 找出石虎關鍵特徵，並回答無毒農田生態題即可通關！
          </p>
        </div>
        {done && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" /> 已通關
          </span>
        )}
      </div>

      {/* Interactive SVG Illustration */}
      <div className="rounded-2xl border border-amber-200 bg-[#F4EFE1] p-3">
        <svg viewBox="0 0 420 260" className="w-full h-auto max-h-72 mx-auto select-none">
          {/* Background hills */}
          <rect width="420" height="260" rx="16" fill="#E8F1DC" />
          <path d="M0 190 Q120 140 240 190 T420 175 L420 260 L0 260 Z" fill="#B9DAA8" />

          {/* Stylized Leopard Cat */}
          <g>
            {/* Tail */}
            <path d="M330 185 Q380 165 385 130" fill="none" stroke="#D99B4E" strokeWidth="18" strokeLinecap="round" />
            <circle cx="378" cy="148" r="5" fill="#5B381B" />
            <circle cx="364" cy="166" r="5" fill="#5B381B" />
            {/* Body */}
            <ellipse cx="265" cy="186" rx="74" ry="42" fill="#E2A453" stroke="#9C6B28" strokeWidth="2.5" />
            {/* Legs */}
            <rect x="210" y="210" width="18" height="34" rx="8" fill="#D99B4E" stroke="#9C6B28" strokeWidth="2" />
            <rect x="295" y="210" width="18" height="34" rx="8" fill="#D99B4E" stroke="#9C6B28" strokeWidth="2" />
            {/* Coin-shaped Spots */}
            {[
              [245, 174, 8],
              [270, 168, 7],
              [296, 176, 8],
              [255, 198, 7],
              [282, 200, 8],
              [315, 192, 6.5],
              [230, 190, 6],
            ].map(([sx, sy, sr], idx) => (
              <g key={idx}>
                <circle cx={sx} cy={sy} r={sr} fill="#7B4B24" />
                <circle cx={sx} cy={sy} r={sr * 0.45} fill="#C6873D" />
              </g>
            ))}

            {/* Head */}
            <ellipse cx="176" cy="128" rx="48" ry="42" fill="#E8B062" stroke="#9C6B28" strokeWidth="2.5" />
            {/* Ears (black back with white spot hint) */}
            <polygon points="136,102 128,58 164,88" fill="#2A241E" />
            <circle cx="139" cy="79" r="5.5" fill="#FFFFFF" />
            <polygon points="196,90 226,58 218,104" fill="#2A241E" />
            <circle cx="212" cy="78" r="6" fill="#FFFFFF" />
            {/* Two Iconic White Forehead Stripes */}
            <path d="M162 124 Q164 106 169 96" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M189 124 Q187 106 182 96" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
            {/* Eyes */}
            <ellipse cx="158" cy="129" rx="7" ry="8" fill="#F4D35E" stroke="#2A241E" strokeWidth="2" />
            <circle cx="158" cy="129" r="3.5" fill="#1F2421" />
            <ellipse cx="194" cy="129" rx="7" ry="8" fill="#F4D35E" stroke="#2A241E" strokeWidth="2" />
            <circle cx="194" cy="129" r="3.5" fill="#1F2421" />
            {/* Nose & mouth */}
            <polygon points="171,142 181,142 176,149" fill="#B55D4C" />
            <path d="M176 149 Q168 156 162 152 M176 149 Q184 156 190 152" fill="none" stroke="#5A3921" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Clickable Hotspots */}
          {TRAITS.map((t, i) => {
            const isFound = found.includes(t.id);
            return (
              <g
                key={t.id}
                transform={`translate(${t.cx}, ${t.cy})`}
                onClick={() => {
                  const next = found.includes(t.id) ? found : [...found, t.id];
                  handleFind(t);
                  checkAutoComplete(next, quizAnswer);
                }}
                className="cursor-pointer"
              >
                {!isFound && (
                  <circle
                    r="20"
                    fill="#F59E0B"
                    opacity="0.45"
                    className="animate-pin-pulse"
                  />
                )}
                <circle
                  r="14"
                  fill={isFound ? "#16A34A" : "#C86D3B"}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="800"
                >
                  {isFound ? "✓" : i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Found Traits Cards */}
      <div className="grid gap-2 sm:grid-cols-3">
        {TRAITS.map((t, i) => {
          const isFound = found.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                const next = found.includes(t.id) ? found : [...found, t.id];
                handleFind(t);
                checkAutoComplete(next, quizAnswer);
              }}
              className={`rounded-2xl border p-3 text-left text-xs transition cursor-pointer ${
                isFound
                  ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                  : "border-dashed border-stone-300 bg-stone-50 text-stone-500 hover:border-amber-400"
              }`}
            >
              <div className="font-extrabold">
                {isFound ? `✓ ${t.label}` : `特徵 ${i + 1}（點圖找出）`}
              </div>
              {isFound && <p className="mt-1 leading-relaxed">{t.desc}</p>}
            </button>
          );
        })}
      </div>

      {/* Eco Food Chain Question */}
      <div className="rounded-2xl border border-stone-200 bg-[#FAF7F0] p-4 space-y-2.5">
        <div className="text-xs sm:text-sm font-extrabold text-stone-900">
          加分挑戰：竹森農民為什麼堅持推動「無毒友善耕作、不放老鼠藥」？
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            "只是為了讓田看起來比較整齊",
            "避免毒藥沿食物鏈造成石虎二次中毒",
            "因為老鼠藥買起來太貴",
          ].map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswerQuiz(idx)}
              className={`rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                quizAnswer === idx
                  ? idx === 1
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-rose-500 bg-rose-50 text-rose-700"
                  : "border-stone-200 bg-white text-stone-700 hover:border-stone-400"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {quizAnswer === 1 && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
            <Sparkles className="h-4 w-4 text-amber-500" />
            答對了！守護食物鏈底層，就是留給石虎一座「安全的飯廳」。
          </div>
        )}
        {quizAnswer !== null && quizAnswer !== 1 && (
          <div className="text-xs font-bold text-rose-600">
            再想想看～石虎吃到中毒的老鼠會怎麼樣呢？
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setFound([]);
            setQuizAnswer(null);
          }}
          className="inline-flex items-center gap-1 text-xs font-bold text-stone-500 hover:text-stone-800 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 重新挑戰
        </button>
      </div>
    </div>
  );
}
