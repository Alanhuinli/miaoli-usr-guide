"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Gamepad2,
  HelpCircle,
  MapPin,
  Navigation,
  Sparkles,
  Users,
} from "lucide-react";
import type {
  AudienceType,
  AudioCuesMap,
  CommunityInfo,
  GuideStop,
} from "@/types/guide";
import CommunityMap from "@/components/CommunityMap";
import AudioGuidePlayer from "@/components/AudioGuidePlayer";
import { useGuide } from "@/context/GuideContext";

interface CommunityGuideClientProps {
  community: CommunityInfo;
}

const AUDIENCE_TABS: { key: AudienceType; label: string }[] = [
  { key: "all", label: "全部 7 站" },
  { key: "family", label: "親子團" },
  { key: "student", label: "學生踏查" },
  { key: "senior", label: "熟齡長青" },
];

export default function CommunityGuideClient({
  community,
}: CommunityGuideClientProps) {
  const { stampedStops } = useGuide();
  const [activeStopId, setActiveStopId] = useState<string>(
    community.stops[0].id
  );
  const [audience, setAudience] = useState<AudienceType>("all");
  const [autoPlayNext, setAutoPlayNext] = useState(false);
  const [shouldAutoStart, setShouldAutoStart] = useState(false);
  const [cuesMap, setCuesMap] = useState<AudioCuesMap>({});
  const [openQuizIdx, setOpenQuizIdx] = useState<number | null>(null);

  useEffect(() => {
    fetch("/audio/cues.json")
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => setCuesMap(data))
      .catch(() => setCuesMap({}));
  }, []);

  useEffect(() => {
    setOpenQuizIdx(null);
  }, [activeStopId]);

  const activeIdx = Math.max(
    0,
    community.stops.findIndex((s) => s.id === activeStopId)
  );
  const activeStop: GuideStop = community.stops[activeIdx];
  const communityStamped = community.stops.filter((s) =>
    stampedStops.includes(s.id)
  ).length;

  function goToStop(stop: GuideStop, autoStart = false) {
    setActiveStopId(stop.id);
    setShouldAutoStart(autoStart);
    const el = document.getElementById("stop-detail-panel");
    if (el && typeof window !== "undefined" && window.innerWidth < 1024) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Community Hero Banner */}
      <section
        className="rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${community.primaryColor} 0%, ${community.secondaryColor} 100%)`,
        }}
      >
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold backdrop-blur-xs">
              <Compass className="h-3.5 w-3.5" />
              {community.regionLabel}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {community.name}｜動態語音導覽
            </h1>
            <p className="text-sm sm:text-base font-medium text-white/95">
              {community.tagline}
            </p>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {community.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <div className="rounded-2xl bg-black/20 px-4 py-3 backdrop-blur-xs text-xs space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/80">本區集章進度</span>
                <span className="font-extrabold text-amber-300">
                  {communityStamped} / {community.stops.length} 站
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/25 overflow-hidden">
                <div
                  className="h-full bg-amber-300 transition-all"
                  style={{
                    width: `${(communityStamped / community.stops.length) * 100}%`,
                  }}
                />
              </div>
              <div className="text-[11px] text-white/80">
                語音：{community.voiceLabel}
              </div>
            </div>
            <Link
              href="/games"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-stone-900 shadow hover:bg-amber-50 transition"
            >
              <Gamepad2 className="h-4 w-4 text-[#C86D3B]" />
              前往山海互動遊戲區
            </Link>
          </div>
        </div>

        {/* Story Arc Chips */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/20 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
          <span className="mr-1 text-amber-200">導覽故事線：</span>
          {community.storyArc.map((arc, i) => (
            <React.Fragment key={arc}>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5">
                {arc}
              </span>
              {i < community.storyArc.length - 1 && (
                <span className="text-white/60">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Audience Filter Bar */}
      <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-stone-800">
            <Users className="h-4 w-4 text-[#1E6B52]" />
            客製化帶團視角切換
          </div>
          <div className="flex flex-wrap gap-1.5">
            {AUDIENCE_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setAudience(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  audience === tab.key
                    ? "bg-[#1E6B52] text-white shadow-xs"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {audience !== "all" && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs space-y-1">
            <div className="font-extrabold text-emerald-950">
              {community.audienceTips[audience].title}：
              {community.audienceTips[audience].summary}
            </div>
            <ul className="list-disc list-inside text-emerald-900 space-y-0.5">
              {community.audienceTips[audience].highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Main Split Grid: Map (Left) + Detail & Audio (Right) */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-20 space-y-4">
          <CommunityMap
            community={community}
            activeStopId={activeStop.id}
            onSelectStop={(stop) => goToStop(stop, false)}
            audience={audience}
          />
          <div className="rounded-2xl border border-stone-200 bg-white px-4 py-3 text-xs text-stone-600 flex items-center justify-between gap-2">
            <span>
              <strong className="text-stone-900">全程建議時長：</strong>
              {community.totalDuration}
            </span>
            <Link
              href={community.slug === "zhusen" ? "/wennei" : "/zhusen"}
              className="inline-flex items-center gap-1 font-bold text-[#1E6B52] hover:underline shrink-0"
            >
              切換至
              {community.slug === "zhusen" ? "竹南塭內" : "銅鑼竹森"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div id="stop-detail-panel" className="lg:col-span-6 space-y-5 scroll-mt-24">
          {/* Audio Player */}
          <AudioGuidePlayer
            stop={activeStop}
            cues={cuesMap[activeStop.id] || []}
            autoPlayNext={autoPlayNext}
            onToggleAutoPlayNext={() => setAutoPlayNext((v) => !v)}
            hasPrev={activeIdx > 0}
            hasNext={activeIdx < community.stops.length - 1}
            shouldAutoStart={shouldAutoStart}
            onAutoStarted={() => setShouldAutoStart(false)}
            onPrev={() => {
              if (activeIdx > 0) {
                goToStop(community.stops[activeIdx - 1], autoPlayNext);
              }
            }}
            onNext={() => {
              if (activeIdx < community.stops.length - 1) {
                goToStop(community.stops[activeIdx + 1], autoPlayNext);
              }
            }}
          />

          {/* Stop Story & Knowledge Card */}
          <article className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-0.5 text-xs font-extrabold text-white"
                    style={{ backgroundColor: activeStop.accentHex }}
                  >
                    第 {activeStop.order} 站・{activeStop.themeCategory}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500">
                    <Clock className="h-3.5 w-3.5" />
                    建議 {activeStop.recommendedMinutes}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900">
                  {activeStop.badge.emoji} {activeStop.title}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-stone-600">
                  {activeStop.subtitle}｜
                  <span className="text-[11px] uppercase tracking-wider text-stone-400">
                    {activeStop.englishTag}
                  </span>
                </p>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeStop.mapsQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-bold text-stone-800 hover:bg-stone-100 shrink-0"
              >
                <Navigation className="h-3.5 w-3.5 text-[#1A6E8E]" />
                Google 導航
              </a>
            </div>

            {/* Core Story Highlight */}
            <div
              className="rounded-2xl p-4 border-l-4 text-sm leading-relaxed text-stone-800"
              style={{
                borderLeftColor: activeStop.accentHex,
                backgroundColor: "#FAF7F0",
              }}
            >
              <div className="mb-1 flex items-center gap-1.5 text-xs font-extrabold text-stone-900">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                核心故事
              </div>
              {activeStop.coreStory}
            </div>

            {/* Audience-specific tip when filtered */}
            {audience !== "all" && (
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-3.5 py-2.5 text-xs font-bold text-indigo-900">
                💡 給本團的小撇步：{activeStop.audienceTip[audience]}
              </div>
            )}

            {/* Detail Paragraphs */}
            <div className="space-y-3 text-sm leading-relaxed text-stone-700">
              {activeStop.detailParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="rounded-xl bg-stone-50 p-3.5 text-xs sm:text-sm text-stone-700 border border-stone-200/80">
                <strong className="text-stone-900">地方脈絡：</strong>
                {activeStop.culturalContext}
              </p>
            </div>

            {/* Fact Sheet */}
            <div className="space-y-2">
              <h3 className="text-sm font-extrabold text-stone-900 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#C86D3B]" />
                在地知識小檔案
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {activeStop.factSheet.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-xl border border-stone-200 bg-stone-50/70 p-3"
                  >
                    <div className="text-[11px] font-bold text-stone-500">
                      {f.label}
                    </div>
                    <div className="mt-0.5 text-xs sm:text-sm font-bold text-stone-900">
                      {f.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Quiz Questions */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-extrabold text-stone-900 flex items-center gap-1.5">
                <HelpCircle className="h-4 w-4 text-[#1E6B52]" />
                導覽互動小提問（點開看參考解答）
              </h3>
              {activeStop.interactions.map((item, idx) => {
                const isOpen = openQuizIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-emerald-200 bg-emerald-50/40 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQuizIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs sm:text-sm font-bold text-emerald-950 cursor-pointer"
                    >
                      <span>
                        Q{idx + 1}. {item.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="border-t border-emerald-200 bg-white px-4 py-3 text-xs sm:text-sm space-y-1.5">
                        <div className="text-stone-500">
                          <strong>小提示：</strong>
                          {item.hint}
                        </div>
                        <div className="text-emerald-900 font-medium">
                          <strong>參考解答：</strong>
                          {item.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Safety & Etiquette Notices */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-950">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                導覽禮儀與安全提醒
              </div>
              <ul className="list-disc list-inside text-xs leading-relaxed text-amber-900 space-y-1">
                {activeStop.safetyNotices.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
