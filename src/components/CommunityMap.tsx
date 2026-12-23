"use client";

import React, { useState } from "react";
import { Check, Image as ImageIcon, X } from "lucide-react";
import type { AudienceType, CommunityInfo, GuideStop } from "@/types/guide";
import { useGuide } from "@/context/GuideContext";

interface CommunityMapProps {
  community: CommunityInfo;
  activeStopId: string;
  onSelectStop: (stop: GuideStop) => void;
  audience: AudienceType;
}

export default function CommunityMap({
  community,
  activeStopId,
  onSelectStop,
  audience,
}: CommunityMapProps) {
  const { isStopStamped } = useGuide();
  const [showBanner, setShowBanner] = useState(false);

  const stops = community.stops;
  const routePathD = stops
    .map((s, i) => {
      const px = s.mapPos.x * 8;
      const py = s.mapPos.y * 6;
      return `${i === 0 ? "M" : "L"} ${px} ${py}`;
    })
    .join(" ");

  return (
    <div className="rounded-3xl border border-stone-200 bg-white shadow-sm overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-[#FAF7F0] px-4 py-3">
        <div>
          <div className="text-xs font-bold text-stone-500">
            互動手繪動態地圖（點選數字地標即可收聽語音）
          </div>
          <div className="text-sm font-extrabold text-stone-900">
            {community.name}｜{community.stops.length} 大導覽標的路線
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowBanner(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-100 cursor-pointer"
        >
          <ImageIcon className="h-3.5 w-3.5 text-[#C86D3B]" />
          對照現場實體立牌
        </button>
      </div>

      {/* Animated Storybook SVG Map */}
      <div className="relative w-full aspect-[4/3] bg-[#E8F1DC] select-none overflow-hidden">
        {community.slug === "zhusen" ? (
          <svg
            viewBox="0 0 800 600"
            className="w-full h-full"
            role="img"
            aria-label="銅鑼竹森社區互動導覽地圖"
          >
            <defs>
              <linearGradient id="zSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D7EED8" />
                <stop offset="55%" stopColor="#EAF2CE" />
                <stop offset="100%" stopColor="#D9E8BA" />
              </linearGradient>
              <linearGradient id="zRiver" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#72BFE0" />
                <stop offset="100%" stopColor="#3B93BE" />
              </linearGradient>
            </defs>

            {/* Terrain */}
            <rect width="800" height="600" fill="url(#zSky)" />

            {/* Rolling Western Hills (Leopard Cat habitat) */}
            <path
              d="M0 170 Q120 90 250 165 T470 140 L470 0 L0 0 Z"
              fill="#B9DAA8"
            />
            <path
              d="M0 245 Q90 195 190 255 T340 230 L340 600 L0 600 Z"
              fill="#C7E0B0"
              opacity="0.6"
            />
            <path
              d="M520 120 Q660 55 800 130 L800 0 L520 0 Z"
              fill="#B3D7A1"
            />

            {/* Rice Terraces / Farmland patches */}
            <rect
              x="60"
              y="330"
              width="140"
              height="65"
              rx="18"
              fill="#E5DE8F"
              opacity="0.65"
            />
            <rect
              x="560"
              y="265"
              width="175"
              height="70"
              rx="20"
              fill="#F1D57C"
              opacity="0.65"
            />
            <text x="647" y="305" fontSize="13" fill="#8A6112" textAnchor="middle" fontWeight="700">
              友善薑黃與稻田
            </text>

            {/* West Lake Creek (Xihu Creek) */}
            <path
              d="M415 0 C395 110, 465 180, 435 280 C405 380, 460 460, 430 600"
              fill="none"
              stroke="url(#zRiver)"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M415 0 C395 110, 465 180, 435 280 C405 380, 460 460, 430 600"
              fill="none"
              stroke="#E2F5FD"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-river-flow"
            />

            {/* Waterbank Label */}
            <text
              x="430"
              y="210"
              fontSize="13"
              fill="#0E5372"
              fontWeight="700"
              transform="rotate(-82 430 210)"
            >
              西湖溪
            </text>

            {/* Bridge near Riverside Park */}
            <rect
              x="398"
              y="435"
              width="68"
              height="16"
              rx="4"
              fill="#C86D3B"
              stroke="#7F3E1D"
              strokeWidth="2"
            />

            {/* Decorative Trees & Hakka Flowers (Tung Blossom dots) */}
            {[
              [80, 120],
              [140, 150],
              [105, 440],
              [190, 505],
              [690, 190],
              [740, 380],
              [620, 520],
              [540, 120],
              [310, 520],
            ].map(([tx, ty], i) => (
              <g key={i} transform={`translate(${tx}, ${ty})`}>
                <rect x="-3" y="4" width="6" height="12" fill="#7D5A3B" />
                <circle cx="0" cy="0" r="14" fill="#4C915F" />
                <circle cx="-6" cy="-4" r="7" fill="#6BB075" />
                {i % 2 === 0 && (
                  <circle cx="6" cy="-3" r="3" fill="#FFFDF5" />
                )}
              </g>
            ))}

            {/* Animated Butterfly accent */}
            <g className="animate-butterfly" transform="translate(560, 460)">
              <path d="M0 0 C-10 -12,-16 4,0 5 C16 4,10 -12,0 0" fill="#E69F38" />
              <circle cx="0" cy="3" r="2" fill="#3B2A1A" />
            </g>

            {/* Cute Leopard Cat illustration near Station 1 */}
            <g transform="translate(595, 115)" className="animate-soft-bob">
              <ellipse cx="0" cy="8" rx="18" ry="11" fill="#E2A453" />
              <circle cx="-12" cy="-2" r="11" fill="#E8B062" />
              <polygon points="-20,-10 -16,-19 -10,-11" fill="#2A241E" />
              <polygon points="-10,-11 -5,-19 -2,-10" fill="#2A241E" />
              <circle cx="-16" cy="-14" r="1.8" fill="#FFFFFF" />
              <circle cx="-6" cy="-14" r="1.8" fill="#FFFFFF" />
              <path d="M-15 -7 L-15 -2 M-9 -7 L-9 -2" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="-4" cy="8" r="2" fill="#6E4420" />
              <circle cx="4" cy="6" r="2.2" fill="#6E4420" />
              <circle cx="10" cy="10" r="1.8" fill="#6E4420" />
            </g>

            {/* Connected Route Dashed Line */}
            <path
              d={routePathD}
              fill="none"
              stroke="#C86D3B"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
              className="animate-route-dash"
            />

            {/* Stop Markers */}
            {stops.map((stop) => {
              const cx = stop.mapPos.x * 8;
              const cy = stop.mapPos.y * 6;
              const isActive = stop.id === activeStopId;
              const stamped = isStopStamped(stop.id);
              const dimmed =
                audience !== "all" && !stop.audiences.includes(audience);
              return (
                <g
                  key={stop.id}
                  transform={`translate(${cx}, ${cy})`}
                  onClick={() => onSelectStop(stop)}
                  className="cursor-pointer transition-opacity"
                  opacity={dimmed ? 0.38 : 1}
                >
                  {isActive && (
                    <circle
                      r="34"
                      fill={stop.accentHex}
                      opacity="0.3"
                      className="animate-pin-pulse"
                    />
                  )}
                  <circle
                    r={isActive ? 26 : 22}
                    fill={isActive ? stop.accentHex : "#FFFFFF"}
                    stroke={stamped ? "#16A34A" : stop.accentHex}
                    strokeWidth={isActive ? 4 : 3}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={isActive ? 17 : 15}
                    fontWeight="800"
                    fill={isActive ? "#FFFFFF" : stop.accentHex}
                  >
                    {stop.order}
                  </text>
                  {stamped && (
                    <g transform="translate(16, -16)">
                      <circle r="9" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
                      <path
                        d="M-3.5 0 L-1 2.8 L4 -3"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                  {/* Label Pill */}
                  <g transform="translate(0, 36)">
                    <rect
                      x="-68"
                      y="-13"
                      width="136"
                      height="26"
                      rx="13"
                      fill={isActive ? "#222624" : "rgba(255,255,255,0.95)"}
                      stroke={isActive ? stop.accentHex : "#D6D3C9"}
                      strokeWidth="1.5"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="12.5"
                      fontWeight="700"
                      fill={isActive ? "#FFFFFF" : "#222624"}
                    >
                      {stop.title.length > 9
                        ? `${stop.title.slice(0, 8)}…`
                        : stop.title}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Title Stamp */}
            <g transform="translate(24, 24)">
              <rect
                width="206"
                height="48"
                rx="14"
                fill="rgba(255,253,247,0.92)"
                stroke="#1E6B52"
                strokeWidth="2"
              />
              <text x="16" y="21" fontSize="14" fontWeight="800" fill="#1E6B52">
                銅鑼竹森社區・山城線
              </text>
              <text x="16" y="38" fontSize="11" fontWeight="600" fill="#5A635E">
                西湖溪 × 石虎棲地 × 客家慢活
              </text>
            </g>
          </svg>
        ) : (
          <svg
            viewBox="0 0 800 600"
            className="w-full h-full"
            role="img"
            aria-label="竹南塭內社區互動導覽地圖"
          >
            <defs>
              <linearGradient id="wSea" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B93BE" />
                <stop offset="100%" stopColor="#1A6E8E" />
              </linearGradient>
              <linearGradient id="wLand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CBE4B6" />
                <stop offset="100%" stopColor="#E6EBC8" />
              </linearGradient>
            </defs>

            {/* Sea (Taiwan Strait on West) */}
            <rect width="800" height="600" fill="url(#wSea)" />

            {/* Landmass & Estuary */}
            <path
              d="M270 0 L800 0 L800 600 L420 600 Q370 500 280 490 Q175 470 150 380 Q135 280 205 180 Q255 110 270 0 Z"
              fill="url(#wLand)"
            />

            {/* Tidal Mudflat Zone */}
            <ellipse
              cx="205"
              cy="435"
              rx="115"
              ry="65"
              fill="#C7AD8B"
              opacity="0.85"
            />

            {/* Zhonggang River branching through land */}
            <path
              d="M660 0 C610 120, 560 220, 500 310 C445 390, 390 480, 290 600"
              fill="none"
              stroke="#57AFD2"
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M660 0 C610 120, 560 220, 500 310 C445 390, 390 480, 290 600"
              fill="none"
              stroke="#E2F5FD"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-river-flow"
            />

            {/* Sea Waves animation */}
            {[
              [40, 120],
              [60, 270],
              [35, 390],
              [80, 510],
            ].map(([wx, wy], i) => (
              <path
                key={i}
                d={`M${wx} ${wy} q18 -10 36 0 t36 0`}
                fill="none"
                stroke="#B8E5F5"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-river-flow"
              />
            ))}

            {/* Mangrove bushes */}
            {[
              [115, 420],
              [155, 390],
              [190, 445],
              [135, 465],
            ].map(([mx, my], i) => (
              <g key={i} transform={`translate(${mx}, ${my})`}>
                <path d="M-8 10 L-4 -2 M0 10 L0 -4 M8 10 L4 -2" stroke="#5A422B" strokeWidth="2.5" />
                <circle cx="0" cy="-6" r="14" fill="#2E7D54" />
                <circle cx="-8" cy="-2" r="9" fill="#3D9A69" />
              </g>
            ))}

            {/* Animated Fiddler Crab on mudflat */}
            <g transform="translate(195, 510)">
              <ellipse cx="0" cy="0" rx="14" ry="9" fill="#D1493B" />
              <g className="animate-crab-wave">
                <ellipse cx="18" cy="-9" rx="11" ry="6" fill="#F29E4C" stroke="#9B2C20" strokeWidth="1.5" />
              </g>
              <circle cx="-5" cy="-11" r="2.2" fill="#1F2421" />
              <circle cx="5" cy="-11" r="2.2" fill="#1F2421" />
            </g>

            {/* Animated Purple Crow Butterfly near windbreak forest */}
            <g className="animate-butterfly" transform="translate(270, 325)">
              <path d="M0 0 C-13 -14,-19 4,0 7 C19 4,13 -14,0 0" fill="#6A4C93" />
              <path d="M-5 -2 C-9 -6,-11 0,-5 1" fill="#A992D4" opacity="0.85" />
              <path d="M5 -2 C9 -6,11 0,5 1" fill="#A992D4" opacity="0.85" />
              <circle cx="0" cy="4" r="2" fill="#1E1B24" />
            </g>

            {/* Coastal Windbreak Forest Trees */}
            {[
              [275, 110],
              [315, 95],
              [355, 120],
              [250, 175],
              [385, 195],
              [670, 480],
            ].map(([tx, ty], i) => (
              <g key={i} transform={`translate(${tx}, ${ty})`}>
                <rect x="-3" y="4" width="6" height="12" fill="#6D4E35" />
                <polygon points="0,-20 -13,6 13,6" fill="#2D6A4F" />
                <polygon points="0,-28 -10,-4 10,-4" fill="#40916C" />
              </g>
            ))}

            {/* Animated Route Line */}
            <path
              d={routePathD}
              fill="none"
              stroke="#E69F38"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
              className="animate-route-dash"
            />

            {/* Stop Markers */}
            {stops.map((stop) => {
              const cx = stop.mapPos.x * 8;
              const cy = stop.mapPos.y * 6;
              const isActive = stop.id === activeStopId;
              const stamped = isStopStamped(stop.id);
              const dimmed =
                audience !== "all" && !stop.audiences.includes(audience);
              return (
                <g
                  key={stop.id}
                  transform={`translate(${cx}, ${cy})`}
                  onClick={() => onSelectStop(stop)}
                  className="cursor-pointer transition-opacity"
                  opacity={dimmed ? 0.38 : 1}
                >
                  {isActive && (
                    <circle
                      r="34"
                      fill={stop.accentHex}
                      opacity="0.3"
                      className="animate-pin-pulse"
                    />
                  )}
                  <circle
                    r={isActive ? 26 : 22}
                    fill={isActive ? stop.accentHex : "#FFFFFF"}
                    stroke={stamped ? "#16A34A" : stop.accentHex}
                    strokeWidth={isActive ? 4 : 3}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={isActive ? 17 : 15}
                    fontWeight="800"
                    fill={isActive ? "#FFFFFF" : stop.accentHex}
                  >
                    {stop.order}
                  </text>
                  {stamped && (
                    <g transform="translate(16, -16)">
                      <circle r="9" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
                      <path
                        d="M-3.5 0 L-1 2.8 L4 -3"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                  <g transform="translate(0, 36)">
                    <rect
                      x="-68"
                      y="-13"
                      width="136"
                      height="26"
                      rx="13"
                      fill={isActive ? "#222624" : "rgba(255,255,255,0.95)"}
                      stroke={isActive ? stop.accentHex : "#D6D3C9"}
                      strokeWidth="1.5"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="12.5"
                      fontWeight="700"
                      fill={isActive ? "#FFFFFF" : "#222624"}
                    >
                      {stop.title.length > 9
                        ? `${stop.title.slice(0, 8)}…`
                        : stop.title}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Title Stamp */}
            <g transform="translate(24, 24)">
              <rect
                width="216"
                height="48"
                rx="14"
                fill="rgba(255,253,247,0.92)"
                stroke="#1A6E8E"
                strokeWidth="2"
              />
              <text x="16" y="21" fontSize="14" fontWeight="800" fill="#1A6E8E">
                竹南塭內社區・濱海線
              </text>
              <text x="16" y="38" fontSize="11" fontWeight="600" fill="#5A635E">
                中港溪口 × 濕地生態 × 百年王爺
              </text>
            </g>
          </svg>
        )}
      </div>

      {/* Horizontal Stop Pill Selector */}
      <div className="flex gap-2 overflow-x-auto border-t border-stone-200 bg-white px-4 py-3">
        {stops.map((s) => {
          const active = s.id === activeStopId;
          const stamped = isStopStamped(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectStop(s)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                active
                  ? "text-white shadow-sm"
                  : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
              }`}
              style={
                active
                  ? { backgroundColor: s.accentHex, borderColor: s.accentHex }
                  : undefined
              }
            >
              <span>{s.order}.</span>
              <span>{s.title}</span>
              {stamped && <Check className="h-3.5 w-3.5 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal for Physical Banner Photo */}
      {showBanner && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setShowBanner(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-auto rounded-3xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-extrabold text-stone-900">
                {community.name}｜現場實體導覽解說地圖立牌
              </div>
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                className="rounded-full bg-stone-100 p-1.5 hover:bg-stone-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={community.bannerImage}
              alt={`${community.name}導覽解說地圖立牌`}
              className="w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
