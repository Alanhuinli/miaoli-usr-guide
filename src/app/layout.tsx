import type { Metadata } from "next";
import "./globals.css";
import { GuideProvider } from "@/context/GuideContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AiTourGuideDrawer from "@/components/AiTourGuideDrawer";

export const metadata: Metadata = {
  title: "苗栗山海雙城動態導覽｜銅鑼竹森 × 竹南塭內（育達 USR）",
  description:
    "育達科技大學教育部第四期（114–116年）USR 計畫《食尚慢活・銀造健康 — 共創苗栗幸福山城》互動動態導覽平台，含台灣真人口吻語音解說、繪本動態地圖、親子互動遊戲與導覽員培訓工具箱。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant-TW" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#222624]">
        <GuideProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AiTourGuideDrawer />
        </GuideProvider>
      </body>
    </html>
  );
}
