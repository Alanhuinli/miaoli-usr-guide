import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#1F352C] text-stone-200 no-print">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/ydu-logo.png"
                alt="育達科技大學校徽"
                className="h-9 w-9 rounded-full bg-white/95 p-1 object-contain"
              />
              <div>
                <div className="font-bold text-white">育達科技大學 USR 計畫</div>
                <div className="text-xs text-emerald-200">
                  教育部第四期（114–116 年）大學社會責任實踐計畫
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-stone-300">
              《食尚慢活・銀造健康 — 共創苗栗幸福山城》串聯銅鑼竹森社區（山城生態客庄）與竹南塭內社區（濱海濕地漁村），以數位故事、真人口吻語音與互動遊戲，邀請旅人慢下來讀懂土地與人情。
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="font-bold text-amber-300">快速導覽路線</div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/zhusen" className="hover:text-white underline-offset-4 hover:underline">
                  山城線｜銅鑼竹森社區 7 大標的
                </Link>
              </li>
              <li>
                <Link href="/wennei" className="hover:text-white underline-offset-4 hover:underline">
                  濱海線｜竹南塭內社區 7 大標的
                </Link>
              </li>
              <li>
                <Link href="/games" className="hover:text-white underline-offset-4 hover:underline">
                  山海互動遊戲區與數位集章護照
                </Link>
              </li>
              <li>
                <Link href="/training" className="hover:text-white underline-offset-4 hover:underline">
                  導覽員培訓與帶團檢核工具箱
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-xs leading-relaxed text-stone-300">
            <div className="text-sm font-bold text-amber-300">資料與禮儀聲明</div>
            <p>
              本網站導覽內容依據《竹森社區導覽員培訓教材（加強版）》、《苗栗竹南塭內社區導覽解說教材（2026 Kevin 編製）》及現場導覽立牌彙整製作。
            </p>
            <p>
              走讀期間請愛護自然棲地、尊重信仰場所禮儀與居民隱私；農特產品（葛根、薑黃）僅作地方飲食文化介紹，不宣稱醫療療效。
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-5 text-center text-[11px] text-stone-400">
          © 2026 育達科技大學 USR 共創苗栗幸福山城｜銅鑼竹森 × 竹南塭內動態導覽平台
        </div>
      </div>
    </footer>
  );
}
