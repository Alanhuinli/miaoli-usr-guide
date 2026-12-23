"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { getStopById } from "@/data/communities";

interface ToastItem {
  id: number;
  emoji: string;
  title: string;
  subtitle: string;
}

interface GuideContextValue {
  seniorMode: boolean;
  toggleSeniorMode: () => void;
  stampedStops: string[];
  stampStop: (stopId: string) => void;
  isStopStamped: (stopId: string) => boolean;
  completedGames: string[];
  completeGame: (gameId: string, label?: string) => void;
  isGameCompleted: (gameId: string) => boolean;
  visitorName: string;
  setVisitorName: (name: string) => void;
  resetProgress: () => void;
}

const STORAGE_KEY = "miaoli_usr_guide_state_v1";

const GuideContext = createContext<GuideContextValue | null>(null);

export function GuideProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [seniorMode, setSeniorMode] = useState(false);
  const [stampedStops, setStampedStops] = useState<string[]>([]);
  const [completedGames, setCompletedGames] = useState<string[]>([]);
  const [visitorName, setVisitorNameState] = useState("");
  const [toast, setToast] = useState<ToastItem | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.seniorMode === "boolean")
          setSeniorMode(parsed.seniorMode);
        if (Array.isArray(parsed.stampedStops))
          setStampedStops(parsed.stampedStops);
        if (Array.isArray(parsed.completedGames))
          setCompletedGames(parsed.completedGames);
        if (typeof parsed.visitorName === "string")
          setVisitorNameState(parsed.visitorName);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle("senior-mode", seniorMode);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          seniorMode,
          stampedStops,
          completedGames,
          visitorName,
        })
      );
    } catch {
      // ignore
    }
  }, [hydrated, seniorMode, stampedStops, completedGames, visitorName]);

  const showToast = useCallback(
    (emoji: string, title: string, subtitle: string) => {
      const id = Date.now();
      setToast({ id, emoji, title, subtitle });
      setTimeout(() => {
        setToast((cur) => (cur?.id === id ? null : cur));
      }, 3600);
    },
    []
  );

  const toggleSeniorMode = useCallback(() => {
    setSeniorMode((prev) => {
      const next = !prev;
      showToast(
        next ? "🔎" : "✨",
        next ? "已開啟「樂齡大字模式」" : "已恢復標準閱讀字級",
        next ? "文字放大、語音預設 0.85x 慢速播放" : "感謝體驗高齡友善設計"
      );
      return next;
    });
  }, [showToast]);

  const stampStop = useCallback(
    (stopId: string) => {
      setStampedStops((prev) => {
        if (prev.includes(stopId)) return prev;
        const stop = getStopById(stopId);
        if (stop) {
          showToast(
            stop.badge.emoji,
            `集章成功！「${stop.badge.name}」`,
            `已收集第 ${prev.length + 1} / 14 枚山海徽章`
          );
        }
        return [...prev, stopId];
      });
    },
    [showToast]
  );

  const isStopStamped = useCallback(
    (stopId: string) => stampedStops.includes(stopId),
    [stampedStops]
  );

  const completeGame = useCallback(
    (gameId: string, label?: string) => {
      setCompletedGames((prev) => {
        if (prev.includes(gameId)) return prev;
        showToast(
          "🏆",
          `闖關成功！${label ? `獲得「${label}」` : ""}`,
          `已完成 ${prev.length + 1} / 4 款山海互動遊戲`
        );
        return [...prev, gameId];
      });
    },
    [showToast]
  );

  const isGameCompleted = useCallback(
    (gameId: string) => completedGames.includes(gameId),
    [completedGames]
  );

  const setVisitorName = useCallback((name: string) => {
    setVisitorNameState(name);
  }, []);

  const resetProgress = useCallback(() => {
    setStampedStops([]);
    setCompletedGames([]);
    showToast("🔄", "已重設探索紀錄", "歡迎重新體驗苗栗山海雙城導覽！");
  }, [showToast]);

  return (
    <GuideContext.Provider
      value={{
        seniorMode,
        toggleSeniorMode,
        stampedStops,
        stampStop,
        isStopStamped,
        completedGames,
        completeGame,
        isGameCompleted,
        visitorName,
        setVisitorName,
        resetProgress,
      }}
    >
      {children}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] pointer-events-none no-print">
          <div className="flex items-center gap-3 rounded-2xl border border-amber-300 bg-[#222624]/95 px-5 py-3 text-white shadow-xl backdrop-blur-sm animate-bounce">
            <span className="text-2xl">{toast.emoji}</span>
            <div>
              <div className="text-sm font-bold text-amber-300">
                {toast.title}
              </div>
              <div className="text-xs text-stone-200">{toast.subtitle}</div>
            </div>
          </div>
        </div>
      )}
    </GuideContext.Provider>
  );
}

export function useGuide() {
  const ctx = useContext(GuideContext);
  if (!ctx) throw new Error("useGuide must be used inside GuideProvider");
  return ctx;
}
