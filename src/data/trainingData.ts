export const FIVE_STEP_METHOD = [
  { step: 1, title: "看到什麼", desc: "先引導團員觀察眼前最吸睛的畫面、物件或地形。" },
  { step: 2, title: "它從哪裡來", desc: "用白話故事說出歷史緣起、自然成因或前人智慧。" },
  { step: 3, title: "為什麼重要", desc: "點出它對生態食物鏈、社區凝聚力或日常生活的價值。" },
  { step: 4, title: "社區做了什麼", desc: "分享居民、志工、長輩與青年一起努力的真實行動。" },
  { step: 5, title: "我們今天怎麼參與", desc: "留下具體行動或暖心反思，讓遊客帶走故事與共鳴。" },
];

export const PRACTICE_STAGES = [
  { step: 1, title: "示範", desc: "資深導覽員進行現場標準口語示範。" },
  { step: 2, title: "分組準備", desc: "學員依據教材核心故事重組自己的口語版講稿。" },
  { step: 3, title: "現場演練", desc: "實地定點計時演練，練習站位、音量與提問拋接。" },
  { step: 4, title: "同儕回饋", desc: "針對正確性、流暢度、禮儀與安全給予具體建議。" },
  { step: 5, title: "修正複演", desc: "調整節奏與應變方式後再次演練，達成認證水準。" },
];

export interface RubricCriterion {
  id: string;
  label: string;
  weight: number;
  zhusenHint: string;
  wenneiHint: string;
}

export const RUBRIC_CRITERIA: Record<"zhusen" | "wennei", RubricCriterion[]> = {
  zhusen: [
    {
      id: "accuracy",
      label: "1. 內容正確性",
      weight: 20,
      zhusenHint: "是否依據社區教材說明？是否避免添加未經確認的誇大資訊或療效宣稱？",
      wenneiHint: "",
    },
    {
      id: "structure",
      label: "2. 故事結構",
      weight: 20,
      zhusenHint: "開場是否吸引人？主題明確？段落轉折自然？結尾留下深刻印象？",
      wenneiHint: "",
    },
    {
      id: "delivery",
      label: "3. 表達技巧",
      weight: 15,
      zhusenHint: "語速適中、音量足夠、眼神環顧全場、肢體與背對陽光站位得宜。",
      wenneiHint: "",
    },
    {
      id: "interaction",
      label: "4. 互動能力",
      weight: 15,
      zhusenHint: "適時拋出提問、帶領觀察任務，面對提問能否妥善回應？",
      wenneiHint: "",
    },
    {
      id: "management",
      label: "5. 場域掌握",
      weight: 15,
      zhusenHint: "動線引導流暢、確實提醒安全事項、時間控制精準。",
      wenneiHint: "",
    },
    {
      id: "respect",
      label: "6. 文化尊重",
      weight: 15,
      zhusenHint: "對伯公與祠堂禮儀、文物、居民隱私與石虎棲地有宣導與示範。",
      wenneiHint: "",
    },
  ],
  wennei: [
    {
      id: "accuracy",
      label: "1. 內容正確性",
      weight: 20,
      zhusenHint: "",
      wenneiHint: "生態知識（紅樹林、招潮蟹、紫斑蝶）、王爺歷史與建築說明是否正確？",
    },
    {
      id: "delivery",
      label: "2. 口語表達與台風",
      weight: 20,
      zhusenHint: "",
      wenneiHint: "語調、音量、節奏、肢體語言與儀態自然度。",
    },
    {
      id: "interaction",
      label: "3. 互動引導能力",
      weight: 20,
      zhusenHint: "",
      wenneiHint: "提問設計、與遊客互動及現場氣氛帶動。",
    },
    {
      id: "timing",
      label: "4. 時間掌控",
      weight: 15,
      zhusenHint: "",
      wenneiHint: "各站解說是否掌握建議時間（全線約 90–120 分鐘），節奏順暢。",
    },
    {
      id: "adaptability",
      label: "5. 應變能力",
      weight: 15,
      zhusenHint: "",
      wenneiHint: "面對天候變化、漲潮或蝴蝶未現身等突發狀況之處理彈性。",
    },
    {
      id: "etiquette",
      label: "6. 禮儀與安全提醒",
      weight: 10,
      zhusenHint: "",
      wenneiHint: "是否落實廟宇禮儀、生態保育觀念與河岸／階梯安全提醒。",
    },
  ],
};

export interface ChecklistGroup {
  id: string;
  title: string;
  items: { id: string; text: string }[];
}

export const CHECKLISTS: Record<"zhusen" | "wennei", ChecklistGroup[]> = {
  zhusen: [
    {
      id: "pre",
      title: "出發前 30 分鐘",
      items: [
        { id: "z-pre-1", text: "確認今日小旅行路線與七大景點開放狀況" },
        { id: "z-pre-2", text: "確認團體人數、長輩／小孩比例及天候雨備" },
        { id: "z-pre-3", text: "確認體驗材料（葛根）與飲品（茶水）是否備齊" },
        { id: "z-pre-4", text: "確認需預約或由社區人員協助開啟之場域鑰匙" },
      ],
    },
    {
      id: "during",
      title: "解說進行中（口袋提醒）",
      items: [
        { id: "z-dur-1", text: "先確認所有團員都看得到標的物才開始講解" },
        { id: "z-dur-2", text: "戶外場域優先提醒行走安全、吊橋禮儀與防蚊蟲" },
        { id: "z-dur-3", text: "進入龍貓伯公與惇敘堂前說明信仰尊重事項" },
        { id: "z-dur-4", text: "每站抓緊一個核心故事，留時間讓遊客拍照提問" },
      ],
    },
    {
      id: "post",
      title: "解說結束後（自我反思）",
      items: [
        { id: "z-post-1", text: "確認遊客至少記住一個深刻的竹森故事" },
        { id: "z-post-2", text: "遇不懂的提問誠實回覆「幫您向社區確認」，不臆測" },
        { id: "z-post-3", text: "於預定時間內完美收尾，收集旅客滿意回饋" },
      ],
    },
  ],
  wennei: [
    {
      id: "pre",
      title: "行前準備",
      items: [
        { id: "w-pre-1", text: "查詢當日潮汐時間（決定招潮蟹與紅樹林站點順序）" },
        { id: "w-pre-2", text: "查詢當日天氣預報與風力，評估防風林賞蝶條件" },
        { id: "w-pre-3", text: "巡檢步道、階梯與廟宇樓梯扶手安全性" },
        { id: "w-pre-4", text: "備妥生態圖卡、擴音設備與緊急聯絡／急救用品" },
      ],
    },
    {
      id: "eco",
      title: "生態站點確認",
      items: [
        { id: "w-eco-1", text: "官義渡公園設施狀況（步道、觀景台、涼亭）" },
        { id: "w-eco-2", text: "紅樹林保護區步道與潮位狀況（勿踩泥灘）" },
        { id: "w-eco-3", text: "招潮蟹觀察點退潮時間再次確認" },
        { id: "w-eco-4", text: "防風林紫斑蝶與單車道近期環境確認" },
      ],
    },
    {
      id: "temple",
      title: "信仰場域與安全服務",
      items: [
        { id: "w-tmp-1", text: "確認德勝宮／三清宮開放時間及是否舉辦法會祭典" },
        { id: "w-tmp-2", text: "宣導廟宇拍照與參觀禮儀，提醒階梯扶手安全" },
        { id: "w-tmp-3", text: "提醒防曬、補水與垃圾不落地，結束收集意見回饋" },
      ],
    },
  ],
};
