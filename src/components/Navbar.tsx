"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpenCheck,
  Compass,
  Gamepad2,
  Home,
  Menu,
  Mountain,
  Waves,
  X,
} from "lucide-react";
import { TOTAL_STOPS_COUNT } from "@/data/communities";
import { useGuide } from "@/context/GuideContext";

const NAV_ITEMS = [
  { href: "/", label: "首頁", icon: Home },
  { href: "/zhusen", label: "銅鑼竹森", icon: Mountain },
  { href: "/wennei", label: "竹南塭內", icon: Waves },
  { href: "/games", label: "遊戲護照", icon: Gamepad2 },
  { href: "/training", label: "導覽員培訓", icon: BookOpenCheck },
];

export default function Navbar() {
  const pathname = usePathname();
  const { seniorMode, toggleSeniorMode, stampedStops, completedGames } =
    useGuide();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF7F0]/95 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/ydu-logo.png"
            alt="育達科技大學校徽"
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
          />
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 text-sm font-extrabold tracking-tight text-[#1E3A2F] sm:text-base">
              <Compass className="h-4 w-4 text-[#C86D3B] hidden sm:inline" />
              苗栗山海雙城導覽
            </div>
            <div className="text-[11px] font-medium text-stone-600">
              育達 USR｜食尚慢活・銀造健康
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-[#1E6B52] text-white shadow-sm"
                    : "text-stone-700 hover:bg-stone-200/70"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <Link
            href="/games#passport"
            title="檢視山海集章護照"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 transition"
          >
            <Award className="h-3.5 w-3.5 text-amber-600" />
            <span>
              {stampedStops.length}/{TOTAL_STOPS_COUNT} 章
            </span>
            {completedGames.length > 0 && (
              <span className="rounded-full bg-amber-200 px-1.5 py-0.5 text-[10px]">
                {completedGames.length} 獎
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleSeniorMode}
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              seniorMode
                ? "border-[#C86D3B] bg-[#C86D3B] text-white shadow-sm"
                : "border-stone-300 bg-white text-stone-700 hover:border-[#1E6B52] hover:text-[#1E6B52]"
            }`}
          >
            <span>{seniorMode ? "大字 ON" : "樂齡大字"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="開啟選單"
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-stone-300 bg-white p-2 text-stone-700"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1.5 shadow-md">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-bold ${
                  active
                    ? "bg-[#1E6B52] text-white"
                    : "text-stone-700 hover:bg-stone-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
          <Link
            href="/games#passport"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-900"
          >
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-600" />
              山海數位集章護照
            </span>
            <span>
              {stampedStops.length}/{TOTAL_STOPS_COUNT} 章・{completedGames.length}/4 獎
            </span>
          </Link>
        </div>
      )}
    </header>
  );
}
