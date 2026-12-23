"use client";

import React, { useState } from "react";
import { Loader2, MessageCircleQuestion, Send, Sparkles, X } from "lucide-react";

interface ChatMsg {
  role: "assistant" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "石虎跟家貓要怎麼分辨？",
  "現在去塭內看招潮蟹要注意什麼？",
  "德勝宮有哪些特別的建築與神蹟？",
  "帶長輩去竹森建議怎麼安排？",
];

export default function AiTourGuideDrawer() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "哈囉！我是苗栗山海雙城的 AI 隨身導覽員 🌿 關於銅鑼竹森或竹南塭內的景點故事、潮汐觀察、長輩路線或在地農產，歡迎直接點下方問題或打字問我喔！",
    },
  ]);

  async function askQuestion(qText: string) {
    const q = qText.trim();
    if (!q || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setLoading(true);
    try {
      const res = await fetch("/api/ai-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            data.answer || "不好意思，暫時找不到相關說明，請稍後再試一次喔！",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "連線稍有忙碌，建議您先收聽各站真人口吻語音導覽，或稍後再問我一次！",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 no-print">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#1E6B52] px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:scale-105 hover:bg-[#165440] cursor-pointer"
        >
          <MessageCircleQuestion className="h-5 w-5 text-amber-300" />
          問 AI 導覽員
        </button>
      ) : (
        <div className="flex h-[470px] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#1E6B52] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-300" />
              <div>
                <div className="text-sm font-bold">AI 隨身導覽員</div>
                <div className="text-[11px] text-emerald-100">
                  依據竹森與塭內導覽教材即時回答
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 hover:bg-white/15 cursor-pointer"
              aria-label="關閉 AI 導覽員"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAF7F0] p-3.5 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#1E6B52] text-white rounded-br-sm"
                      : "bg-white text-stone-800 border border-stone-200 rounded-bl-sm shadow-xs"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-stone-500 px-1">
                <Loader2 className="h-4 w-4 animate-spin text-[#1E6B52]" />
                正在翻閱導覽教材中...
              </div>
            )}

            {messages.length <= 2 && (
              <div className="pt-1 space-y-1.5">
                <div className="text-[11px] font-bold text-stone-500">
                  快速提問：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => askQuestion(q)}
                      className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-xs font-medium text-[#1E6B52] hover:bg-emerald-50 cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-stone-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="輸入您的問題..."
              className="flex-1 rounded-full border border-stone-300 px-3.5 py-2 text-sm focus:border-[#1E6B52] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C86D3B] text-white hover:bg-[#b05d30] disabled:opacity-40 cursor-pointer"
              aria-label="送出問題"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
