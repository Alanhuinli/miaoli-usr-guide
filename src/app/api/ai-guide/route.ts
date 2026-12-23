import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { ALL_STOPS, COMMUNITIES } from "@/data/communities";

export const dynamic = "force-dynamic";

function buildKnowledgeBase(): string {
  return ALL_STOPS.map(
    (s) =>
      `【${COMMUNITIES[s.community].name}｜第${s.order}站：${s.title}】\n` +
      `核心故事：${s.coreStory}\n` +
      `詳細內容：${s.detailParagraphs.join(" ")}\n` +
      `小檔案：${s.factSheet.map((f) => `${f.label}=${f.value}`).join("；")}\n` +
      `注意事項：${s.safetyNotices.join("；")}`
  ).join("\n\n");
}

function offlineFallbackAnswer(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("石虎") || q.includes("家貓") || q.includes("斑點")) {
    return "分辨石虎與家貓只要記住三大特徵喔！① 額頭與眼窩內側有兩條明顯白線；② 耳朵背面是黑底加上明顯白色斑塊（像假眼）；③ 身上是錢幣狀斑點，而不是條紋。竹森社區推動無毒友善耕作，就是為了留給石虎一座「安全的飯廳」！";
  }
  if (q.includes("招潮蟹") || q.includes("退潮") || q.includes("漲潮") || q.includes("泥球")) {
    return "想看清白招潮蟹，務必挑「退潮時段」喔！雄蟹會揮舞巨無霸大螯求偶與宣示地盤，而吃飯用的是另一隻小螯，會把泥沙送進口中濾食有機質，再吐出一顆顆小泥球堆在洞口旁。記得遠觀不抓捕、也別踩入泥灘深處！";
  }
  if (q.includes("葛根") || q.includes("薑黃")) {
    return "竹森的葛根粉需歷經「挖取→清洗→剝皮→磨漿→沉澱→曬乾」六道工序，超過 10 公斤生根才洗得出 1 公斤純粉；薑黃則是與苗栗農改場合作，1 公斤乾薑黃萃取出的薑黃素不到 5 公克！提醒大家：葛根茶與薑黃產品僅作地方傳統飲食介紹，不宣稱任何醫療療效喔。";
  }
  if (q.includes("德勝宮") || q.includes("豬母圓") || q.includes("鯨魚") || q.includes("三清宮")) {
    return "竹南塭內德勝宮建於清同治九年（1870年），擁有三大建築奇蹟：「一廟二宮」（一樓奉三府千歲、二三樓三清宮）、帝王級「五門開」，以及八卦藻井煙囪效應排煙與環保金爐。廟裡還流傳 1943 年大鯨魚翻船警示神蹟，與二戰空襲期間「搓豬母圓」保平安的溫暖傳統！";
  }
  if (q.includes("紫斑蝶") || q.includes("防風林") || q.includes("紅樹林")) {
    return "紅樹林靠「支柱根」穩固抗浪、靠「呼吸根」在缺氧泥地呼吸；往陸地走進濱海防風林，就能遇見翅膀閃耀藍紫光澤的紫斑蝶（幼蟲吃含生物鹼植物形成「警戒色」防禦）。蝴蝶活動受季節與風力影響，晴朗無風的上午至午後最適合觀察。";
  }
  if (q.includes("長輩") || q.includes("阿公") || q.includes("阿嬤") || q.includes("熟齡") || q.includes("親子")) {
    return "如果是帶長輩出遊，竹森線建議善用水岸公園專為長輩設計的平坦石椅休憩，並在惇敘堂聽懷舊故事；塭內線建議以官義渡涼亭賞夕陽與德勝宮廟埕為主，上下三清宮務必扶好扶手！網站右上角還有「樂齡大字」按鈕，開啟後語音會自動切換 0.85x 慢速播放。";
  }
  return "歡迎探索苗栗山海雙城！您可以問我：「石虎跟家貓怎麼分？」、「看招潮蟹要挑什麼時候？」、「德勝宮有什麼奇蹟？」、「竹森葛根粉怎麼做？」，或「帶長輩來怎麼安排路線？」，我都會依據兩份社區教材為您親切解答！";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const question = String(body?.question || "").trim().slice(0, 400);
    if (!question) {
      return NextResponse.json({ error: "請輸入想詢問的導覽問題。" }, { status: 400 });
    }

    const apiKey = (process.env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      return NextResponse.json({
        answer: offlineFallbackAnswer(question),
        source: "offline",
      });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const contextText = buildKnowledgeBase();
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `你是一位親切溫暖的育達科技大學 USR《食尚慢活・銀造健康》苗栗在地導覽員，請「嚴格依據下方教材資料」，使用台灣繁體中文與口語親切口氣回答遊客提問（約 80～180 字，條理清楚）。\n規範：\n1. 不可捏造教材以外的數據或歷史。\n2. 提及葛根或薑黃時，不可宣稱任何醫療或療效。\n3. 適時提醒生態保育、潮汐或廟宇禮儀。\n\n【社區導覽教材資料庫】\n${contextText}\n\n【遊客提問】\n${question}`,
      });

      const answer = response.text?.trim();
      if (answer) {
        return NextResponse.json({ answer, source: "gemini" });
      }
    } catch (aiErr) {
      console.error("Gemini fallback triggered:", aiErr);
    }

    return NextResponse.json({
      answer: offlineFallbackAnswer(question),
      source: "offline",
    });
  } catch {
    return NextResponse.json(
      { answer: offlineFallbackAnswer(""), source: "offline" },
      { status: 200 }
    );
  }
}
