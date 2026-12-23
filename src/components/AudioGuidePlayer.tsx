"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  Repeat,
} from "lucide-react";
import type { AudioCue, GuideStop } from "@/types/guide";
import { useGuide } from "@/context/GuideContext";

interface AudioGuidePlayerProps {
  stop: GuideStop;
  cues: AudioCue[];
  autoPlayNext: boolean;
  onToggleAutoPlayNext: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  shouldAutoStart?: boolean;
  onAutoStarted?: () => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

const SPEED_OPTIONS = [
  { rate: 0.85, label: "0.85x 慢速" },
  { rate: 1, label: "1.0x 標準" },
  { rate: 1.25, label: "1.25x 快速" },
];

export default function AudioGuidePlayer({
  stop,
  cues,
  autoPlayNext,
  onToggleAutoPlayNext,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  shouldAutoStart,
  onAutoStarted,
}: AudioGuidePlayerProps) {
  const { seniorMode, stampStop, isStopStamped } = useGuide();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(
    seniorMode ? 0.85 : 1
  );
  const [showScript, setShowScript] = useState(true);
  const stampedRef = useRef(false);

  useEffect(() => {
    setPlaybackRate(seniorMode ? 0.85 : 1);
  }, [seniorMode]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = playbackRate;
  }, [playbackRate, stop.id]);

  useEffect(() => {
    const audio = audioRef.current;
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    stampedRef.current = false;

    if (audio) {
      audio.load();
      audio.playbackRate = playbackRate;
      if (shouldAutoStart) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false))
          .finally(() => onAutoStarted?.());
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stop.id]);

  const activeCueIndex = cues.findIndex(
    (c, idx) =>
      currentTime >= c.startSec - 0.15 &&
      (currentTime <= c.endSec + 0.15 ||
        (idx < cues.length - 1 && currentTime < cues[idx + 1].startSec))
  );

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.playbackRate = playbackRate;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  function handleSeek(val: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = val;
    setCurrentTime(val);
  }

  function handleJumpToCue(startSec: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = startSec;
    setCurrentTime(startSec);
    if (audio.paused) {
      audio.playbackRate = playbackRate;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }

  const stamped = isStopStamped(stop.id);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className="rounded-3xl border border-stone-200 bg-white shadow-sm overflow-hidden"
      style={{ borderTopColor: stop.accentHex, borderTopWidth: "4px" }}
    >
      <audio
        ref={audioRef}
        src={stop.audioFile}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          const cur = e.currentTarget.currentTime;
          const dur = e.currentTarget.duration || 0;
          setCurrentTime(cur);
          if (dur > 0 && cur / dur >= 0.55 && !stampedRef.current && !stamped) {
            stampedRef.current = true;
            stampStop(stop.id);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          if (!stamped) stampStop(stop.id);
          if (autoPlayNext && hasNext) {
            onNext();
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div className="p-4 sm:p-5 space-y-4">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-xs"
              style={{ backgroundColor: stop.accentHex }}
            >
              {isPlaying ? (
                <div className="flex items-end gap-0.5 h-5">
                  <span className="w-1 bg-white rounded-full animate-eq-1" />
                  <span className="w-1 bg-white rounded-full animate-eq-2" />
                  <span className="w-1 bg-white rounded-full animate-eq-3" />
                  <span className="w-1 bg-white rounded-full animate-eq-4" />
                </div>
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </div>
            <div>
              <div className="text-xs font-bold text-stone-500">
                真人口氣語音導覽｜{stop.voiceActor}
              </div>
              <div className="text-sm font-extrabold text-stone-900">
                第 {stop.order} 站：{stop.title}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => stampStop(stop.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              stamped
                ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                : "bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {stamped ? `已獲「${stop.badge.name}」` : "點此完成本站集章"}
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-3 rounded-2xl bg-[#FAF7F0] p-3.5 border border-stone-200/70">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label="上一站"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 disabled:opacity-35 cursor-pointer"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "暫停語音導覽" : "播放語音導覽"}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
              style={{ backgroundColor: stop.accentHex }}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5 ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              aria-label="下一站"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 disabled:opacity-35 cursor-pointer"
            >
              <SkipForward className="h-4 w-4" />
            </button>

            {/* Progress bar */}
            <div className="flex-1 space-y-1">
              <div className="relative flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  aria-label="語音播放進度"
                  className="w-full h-2 cursor-pointer accent-[#1E6B52] rounded-lg"
                />
              </div>
              <div className="flex justify-between text-[11px] font-mono text-stone-500">
                <span>{formatTime(currentTime)}</span>
                <span>{duration > 0 ? formatTime(duration) : "約 1:00"}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-200/70">
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-bold text-stone-500 mr-1">
                語速：
              </span>
              {SPEED_OPTIONS.map((opt) => (
                <button
                  key={opt.rate}
                  type="button"
                  onClick={() => setPlaybackRate(opt.rate)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                    playbackRate === opt.rate
                      ? "bg-[#1E6B52] text-white"
                      : "bg-white text-stone-600 border border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleAutoPlayNext}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold border transition cursor-pointer ${
                  autoPlayNext
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
                }`}
              >
                <Repeat className="h-3 w-3" />
                {autoPlayNext ? "全線連播中" : "自動連播"}
              </button>
              <button
                type="button"
                onClick={() => setShowScript((s) => !s)}
                className="rounded-full bg-white border border-stone-200 px-2.5 py-1 text-[11px] font-bold text-stone-600 hover:bg-stone-100 cursor-pointer"
              >
                {showScript ? "隱藏講稿" : "顯示逐字稿"}
              </button>
            </div>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full transition-all duration-150"
              style={{
                width: `${progressPct}%`,
                backgroundColor: stop.accentHex,
              }}
            />
          </div>
        </div>

        {/* Synchronized Lyrics / Script */}
        {showScript && (
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-stone-500 flex items-center justify-between">
              <span>同步導覽逐字字幕（點任一句可跳轉播放）</span>
              <span className="text-emerald-700">聽過 55% 自動集章</span>
            </div>
            <div className="max-h-48 overflow-y-auto rounded-2xl border border-stone-200 bg-stone-50/70 p-3 space-y-1.5 text-sm leading-relaxed">
              {cues.length > 0 ? (
                cues.map((cue, idx) => {
                  const active = idx === activeCueIndex;
                  return (
                    <button
                      key={`${idx}-${cue.startSec}`}
                      type="button"
                      onClick={() => handleJumpToCue(cue.startSec)}
                      className={`w-full text-left rounded-xl px-3 py-1.5 transition cursor-pointer ${
                        active
                          ? "bg-amber-100 text-stone-950 font-bold border-l-4 border-[#C86D3B]"
                          : "text-stone-600 hover:bg-white hover:text-stone-900"
                      }`}
                    >
                      {cue.text}
                    </button>
                  );
                })
              ) : (
                <p className="text-stone-700 px-1">{stop.spokenScript}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
