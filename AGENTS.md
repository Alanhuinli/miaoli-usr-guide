# 育達科技大學 USR｜苗栗山海雙城動態導覽網站（`miaoli-usr-guide`）

## 1. 專案定位
- **計畫名稱**：教育部第四期（114–116 年）大學社會責任實踐計畫《食尚慢活・銀造健康 — 共創苗栗幸福山城》
- **涵蓋場域**：
  - `/zhusen`：銅鑼竹森社區（山城生態客庄，7 大標的）
  - `/wennei`：竹南塭內社區（濱海濕地漁村，教材 5 標的＋現場立牌第 6、7 站共 7 大標的）
  - `/games`：山海互動遊戲區（4 款互動遊戲）與數位集章護照＋PNG 證書下載
  - `/training`：導覽員培訓工具箱（解說五步法、演練計時器、帶團檢核清單、100 分線上評量表）
- **技術棧**：Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + `@google/genai` (`gemini-2.5-flash`，附離線關鍵字退回機制) + Python `edge-tts` 預先合成台灣神經網路語音 MP3 與逐句時間碼。

## 2. 語音合成指令
如需更新講稿後重新合成 14 站 MP3 與逐句字幕（`public/audio/cues.json`）：
```powershell
python scripts/generate_audio.py
```
- 竹森 7 站：`zh-TW-HsiaoChenNeural`（曉臻，`-4%`）
- 塭內 7 站：`zh-TW-HsiaoYuNeural`（曉雨，`-4%`，主聲線 `YunJheNeural` 無回應時自動啟用）
- 腳本自動從 `src/data/communities.ts` 讀取 `spokenScript` 確保音檔與前台逐字稿一致。

## 3. 重要規範
- 葛根、薑黃等農特產品解說僅作地方飲食與文化介紹，**嚴禁宣稱醫療或療效**。
- 生態觀察與信仰場所均保留安全提醒與尊重禮儀指引。
- `.env.local` 僅存放 `GEMINI_API_KEY`，不可上傳至 GitHub。
