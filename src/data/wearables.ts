import type { Locale } from "./translations";

export type WearableId =
  | "apple-watch"
  | "garmin"
  | "oura"
  | "fitbit"
  | "eeg";

export interface WearablePreset {
  id: WearableId;
  name: string;
  protocol: string;
  category: Record<Locale, string>;
  score: number;
  totalSleep: string;
  restingHr: string;
  extraLabel: Record<Locale, string>;
  extraValue: string;
  stages: {
    awake: number;
    light: number;
    rem: number;
    deep: number;
  };
  aiInsight: Record<Locale, string>;
}

export const WEARABLE_STORAGE_KEY = "son_wellness_demo_wearable";

export const DEFAULT_TELEMETRY = {
  score: 84,
  totalSleep: "7h 42m",
  restingHr: "58 bpm",
  extraLabel: {
    th: "HRV เฉลี่ย",
    en: "Avg HRV",
    zh: "平均 HRV",
  } as Record<Locale, string>,
  extraValue: "54 ms",
  stages: { awake: 8, light: 44, rem: 24, deep: 24 },
};

export const WEARABLE_DEVICES: WearablePreset[] = [
  {
    id: "apple-watch",
    name: "Apple Watch Series / Ultra",
    protocol: "Apple HealthKit · Bluetooth LE (Demo)",
    category: {
      th: "สมาร์ทวอทช์ · ซิงก์ Sleep Stages & HRV",
      en: "Smartwatch · Sleep Stages & HRV Sync",
      zh: "智能手表 · 同步睡眠分期与 HRV",
    },
    score: 88,
    totalSleep: "7h 54m",
    restingHr: "55 bpm",
    extraLabel: { th: "HRV คืนนี้", en: "Nightly HRV", zh: "夜间 HRV" },
    extraValue: "64 ms",
    stages: { awake: 6, light: 41, rem: 27, deep: 26 },
    aiInsight: {
      th: "HRV เพิ่มขึ้น +10 ms หลังฝึกหายใจ 4-7-8 ก่อนนอน แนะนำเข้านอนก่อน 23:00 เพื่อรักษา Deep Sleep",
      en: "HRV rose +10 ms after evening 4-7-8 breathwork. Aim for lights-out by 23:00 to sustain Deep Sleep.",
      zh: "睡前 4-7-8 呼吸后 HRV 提升 +10 ms，建议今晚 23:00 前入睡以延续深睡表现。",
    },
  },
  {
    id: "garmin",
    name: "Garmin Fenix / Venu",
    protocol: "Garmin Connect Health API (Demo)",
    category: {
      th: "สมาร์ทวอทช์สุขภาพ · Body Battery & Stress",
      en: "Performance Watch · Body Battery & Stress",
      zh: "运动健康手表 · 身体电量与压力监测",
    },
    score: 86,
    totalSleep: "7h 48m",
    restingHr: "53 bpm",
    extraLabel: { th: "Body Battery", en: "Body Battery", zh: "身体电量" },
    extraValue: "91 / 100",
    stages: { awake: 5, light: 43, rem: 25, deep: 27 },
    aiInsight: {
      th: "Body Battery ฟื้นฟูแตะ 91 คะแนน ภาวะความเครียดขณะหลับต่ำมาก เหมาะสำหรับโฟกัสงานสำคัญวันนี้",
      en: "Body Battery recharged to 91 with minimal overnight stress—ideal baseline for high-focus output today.",
      zh: "身体电量恢复至 91，夜间压力维持低位，今天适合安排高专注度深度工作。",
    },
  },
  {
    id: "oura",
    name: "Oura Ring Gen 4",
    protocol: "Oura Cloud Readiness & Temp (Demo)",
    category: {
      th: "แหวนอัจฉริยะ · อุณหภูมิร่างกาย & Readiness",
      en: "Smart Ring · Skin Temp & Readiness",
      zh: "智能指环 · 体温趋势与恢复就绪度",
    },
    score: 91,
    totalSleep: "8h 05m",
    restingHr: "52 bpm",
    extraLabel: { th: "อุณหภูมิแกนกลาง", en: "Temp Trend", zh: "体温变化" },
    extraValue: "-0.1 °C",
    stages: { awake: 4, light: 39, rem: 28, deep: 29 },
    aiInsight: {
      th: "อุณหภูมิลดลงอย่างสมดุลพร้อม Deep Sleep 29% แสดงว่าระบบประสาทและร่างกายฟื้นตัวเต็มที่",
      en: "Optimal thermal drop paired with 29% Deep Sleep signals full overnight autonomic restoration.",
      zh: "核心体温平稳下降配合 29% 深度睡眠，表明神经与体能已充分修复。",
    },
  },
  {
    id: "fitbit",
    name: "Fitbit Sense / Charge",
    protocol: "Fitbit Sleep Profile API (Demo)",
    category: {
      th: "สายรัดข้อมือสุขภาพ · SpO2 & Sleep Profile",
      en: "Wellness Tracker · SpO2 & Sleep Profile",
      zh: "健康手环 · 血氧与睡眠档案",
    },
    score: 82,
    totalSleep: "7h 28m",
    restingHr: "59 bpm",
    extraLabel: { th: "ออกซิเจน (SpO2)", en: "Estimated SpO2", zh: "夜间血氧" },
    extraValue: "98%",
    stages: { awake: 9, light: 46, rem: 23, deep: 22 },
    aiInsight: {
      th: "มีช่วงตื่นสั้น 9% ช่วงตี 3 แนะนำลดแสงสีฟ้า 45 นาทีก่อนนอนและจิบชาคาโมมายล์อุ่นคืนนี้",
      en: "Detected 9% brief wakefulness around 3 AM—try a 45-minute digital sunset and warm chamomile tonight.",
      zh: "凌晨 3 点附近有 9% 短暂清醒，建议今晚睡前 45 分钟远离屏幕并饮用洋甘菊热茶。",
    },
  },
  {
    id: "eeg",
    name: "EEG Headband · Muse / BrainCo",
    protocol: "WOBR AI × DEEP PEACE Alpha/Theta (Demo)",
    category: {
      th: "สายคาดคลื่นสมอง EEG · วัดคลื่น Alpha / Theta",
      en: "EEG Neuro-Headband · Alpha & Theta Calm",
      zh: "EEG 脑电头环 · Alpha / Theta 放松波监测",
    },
    score: 93,
    totalSleep: "7h 50m",
    restingHr: "54 bpm",
    extraLabel: { th: "คลื่นสงบ Alpha", en: "Alpha Calm Index", zh: "Alpha 平静指数" },
    extraValue: "84%",
    stages: { awake: 4, light: 38, rem: 27, deep: 31 },
    aiInsight: {
      th: "คลื่น Alpha-Theta นิ่งเร็วภายใน 7 นาทีหลังฟัง Sound Bath ช่วยให้เข้าสู่ช่วงหลับลึกได้ต่อเนื่อง",
      en: "Alpha-Theta stabilization reached in 7 minutes during Sound Bath acoustics, supporting unbroken Deep Sleep.",
      zh: "聆听颂钵声浴 7 分钟内脑波即进入平稳 Alpha-Theta 频段，深睡连续性极佳。",
    },
  },
];

export function getWearableById(id: WearableId | null): WearablePreset | null {
  if (!id) return null;
  return WEARABLE_DEVICES.find((d) => d.id === id) ?? null;
}

export interface QuizQuestion {
  id: string;
  q: Record<Locale, string>;
  options: { label: Record<Locale, string>; score: number }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "latency",
    q: {
      th: "1. ปกติใช้เวลานานแค่ไหนกว่าจะหลับหลังปิดไฟ?",
      en: "1. How long does it usually take you to fall asleep?",
      zh: "1. 关灯后通常需要多久才能入睡？",
    },
    options: [
      {
        label: { th: "ไม่เกิน 15 นาที หลับง่ายสบาย ๆ", en: "Under 15 minutes", zh: "15 分钟以内，轻松入睡" },
        score: 25,
      },
      {
        label: { th: "ประมาณ 20–40 นาที ยังพอคิดเรื่องต่าง ๆ อยู่บ้าง", en: "20–40 minutes with mild thoughts", zh: "20–40 分钟，思绪略活跃" },
        score: 16,
      },
      {
        label: { th: "เกิน 45 นาทีขึ้นไป พลิกตัวไปมา", en: "Over 45 minutes, restless", zh: "超过 45 分钟，辗转难眠" },
        score: 8,
      },
    ],
  },
  {
    id: "screen",
    q: {
      th: "2. ช่วง 1 ชั่วโมงก่อนเข้านอน คุณมักทำอะไรเป็นประจำ?",
      en: "2. What is your usual habit in the hour before bed?",
      zh: "2. 睡前一小时您通常在做什么？",
    },
    options: [
      {
        label: { th: "หรี่ไฟ อ่านหนังสือ หรือผ่อนคลายแบบไม่ดูจอ", en: "Dim lights, reading, or screen-free unwind", zh: "调暗灯光、阅读或远离电子屏幕" },
        score: 25,
      },
      {
        label: { th: "เช็กมือถือ/ดูซีรีส์นิดหน่อยก่อนวาง", en: "Light phone scrolling before bed", zh: "刷一会儿手机或看剧" },
        score: 15,
      },
      {
        label: { th: "ตอบงานและไถฟีดจนหลับคามือถือ", en: "Answering work & scrolling until exhausted", zh: "处理工作或刷手机直到眼皮打架" },
        score: 7,
      },
    ],
  },
  {
    id: "morning",
    q: {
      th: "3. ความรู้สึกตอนตื่นนอนตอนเช้าเป็นอย่างไร?",
      en: "3. How do you usually feel upon waking?",
      zh: "3. 早晨醒来时的状态如何？",
    },
    options: [
      {
        label: { th: "สดชื่น ตื่นเต็มตาพร้อมเริ่มวันใหม่", en: "Refreshed and clear-headed", zh: "神清气爽，精力充沛" },
        score: 25,
      },
      {
        label: { th: "งัวเงียช่วงแรก ต้องพึ่งกาแฟถึงจะตื่น", en: "Groggy until caffeine kicks in", zh: "略显困倦，需要咖啡提神" },
        score: 15,
      },
      {
        label: { th: "นอนครบชั่วโมงแต่ยังรู้สึกเหนื่อยล้า", en: "Still exhausted despite enough hours", zh: "睡够时长却依然疲惫" },
        score: 8,
      },
    ],
  },
  {
    id: "goal",
    q: {
      th: "4. เป้าหมายหลักที่คุณอยากได้จากการดูแลการนอนคืออะไร?",
      en: "4. What is your primary sleep wellness goal?",
      zh: "4. 您最希望通过睡眠疗愈获得什么改善？",
    },
    options: [
      {
        label: { th: "อยากหลับเร็วขึ้นและหยุดคิดวนเรื่องงานก่อนนอน", en: "Fall asleep faster & quiet racing thoughts", zh: "更快入睡，放下睡前工作焦虑" },
        score: 20,
      },
      {
        label: { th: "อยากเพิ่ม Deep Sleep ตื่นมาฟื้นฟูร่างกายเต็มที่", en: "Deeper physical recovery & waking refreshed", zh: "提升深睡比例，醒来真正恢复精力" },
        score: 22,
      },
      {
        label: { th: "อยากสร้างกิจวัตรผ่อนคลายระดับพรีเมียมทุกค่ำคืน", en: "Build a calming luxury nightly ritual", zh: "建立专属的五星级每晚放松仪式" },
        score: 25,
      },
    ],
  },
];

export interface SevenDayHabit {
  day: number;
  pillar: string;
  title: Record<Locale, string>;
  action: Record<Locale, string>;
}

export const SEVEN_DAY_PLAN: SevenDayHabit[] = [
  {
    day: 1,
    pillar: "01 · Sleep Science",
    title: { th: "ตั้งเวลาตื่นคงที่ + รับแสงเช้า", en: "Fixed Wake Anchor & Morning Light", zh: "固定起床时间 + 晨间自然光" },
    action: {
      th: "รับแสงแดดธรรมชาติ 10 นาทีภายใน 30 นาทีหลังตื่น เพื่อรีเซ็ตนาฬิกาชีวิต",
      en: "Get 10 minutes of outdoor daylight within 30 minutes of waking to anchor melatonin timing.",
      zh: "起床后 30 分钟内接触 10 分钟自然光，校准人体生物钟。",
    },
  },
  {
    day: 2,
    pillar: "08 · Sleep Nutrition",
    title: { th: "ตัดคาเฟอีน 8 ชั่วโมงก่อนนอน", en: "8-Hour Caffeine Cutoff", zh: "睡前 8 小时停止咖啡因" },
    action: {
      th: "งดกาแฟและชาที่มีคาเฟอีนหลังบ่าย 2–3 โมง และเปลี่ยนเป็นน้ำอุ่นหรือชาสมุนไพรช่วงค่ำ",
      en: "Stop coffee, matcha, and energy drinks 8 hours before bedtime; switch to chamomile at night.",
      zh: "午后 2–3 点后停饮咖啡与含咖啡因茶饮，晚间改饮温热花草茶。",
    },
  },
  {
    day: 3,
    pillar: "02 · Breathwork",
    title: { th: "ฝึกหายใจ 4-7-8 ก่อนปิดไฟ 4 รอบ", en: "4 Cycles of 4-7-8 Breathwork", zh: "睡前 4 组 4-7-8 放松呼吸" },
    action: {
      th: "เอนตัวบนเตียงแล้วหายใจตามจังหวะ 4-7-8 อย่างนุ่มนวลเพื่อส่งสัญญาณให้ระบบประสาทผ่อนคลาย",
      en: "Recline in bed and complete 4 gentle 4-7-8 breathing cycles to shift into parasympathetic calm.",
      zh: "躺卧床上完成 4 组轻柔 4-7-8 呼吸，平稳切换至副交感放松模式。",
    },
  },
  {
    day: 4,
    pillar: "05 · Sleep Yoga",
    title: { th: "ยืดคอ บ่า ไหล่ 5 นาทีบนเตียง", en: "5-Min Neck & Shoulder Release", zh: "5 分钟睡前肩颈舒展" },
    action: {
      th: "คลายกล้ามเนื้อคอ บ่า และแผ่นหลังเบา ๆ เพื่อลดความตึงสะสมจากการนั่งทำงานทั้งวัน",
      en: "Gentle seated twist, neck release, and child’s pose to dissolve desk tension before lying down.",
      zh: "轻柔放松肩颈与腰背，卸下一整天伏案积累的深层僵硬。",
    },
  },
  {
    day: 5,
    pillar: "09 · Sleep Environment",
    title: { th: "Digital Sunset 45 นาทีก่อนหลับ", en: "45-Min Digital Sunset", zh: "睡前 45 分钟数字日落" },
    action: {
      th: "หรี่ไฟในห้องเป็นโทนวอร์ม ปรับอุณหภูมิสบายตัว และวางมือถือนอกระยะเอื้อมมือ",
      en: "Dim room lamps to warm amber, cool the bedroom, and charge your phone out of arm’s reach.",
      zh: "调暗暖色灯光、微调室温，将手机放在伸手够不到的位置充电。",
    },
  },
  {
    day: 6,
    pillar: "06 · Aromatherapy & Sound",
    title: { th: "สร้างกลิ่นประจำตัว + ฟังเสียงขันทิเบต", en: "Scent Cue + Acoustic Wind-Down", zh: "香氛锚点 + 颂钵声景" },
    action: {
      th: "แตะกลิ่นลาเวนเดอร์หรือคาโมมายล์ที่หมอน พร้อมเปิดเสียงคลื่นขันทิเบตเบา ๆ 10 นาที",
      en: "Mist lavender or chamomile on bedding and listen to 10 minutes of soft Tibetan bowl acoustics.",
      zh: "在枕边轻喷薰衣草或洋甘菊香氛，聆听 10 分钟舒缓颂钵声波。",
    },
  },
  {
    day: 7,
    pillar: "04 · Body Scan & Review",
    title: { th: "Body Scan & เช็กแนวโน้มการนอน", en: "Full Body Scan & Weekly Check-In", zh: "全身扫描与一周睡眠复盘" },
    action: {
      th: "ฝึกผ่อนคลายร่างกายจากปลายเท้าสู่ศีรษะ และทบทวนว่าคืนไหนที่คุณตื่นมาสดชื่นที่สุด",
      en: "Scan from toes to temples releasing any bracing, and review your weekly rest trend.",
      zh: "从足尖至眉心逐部位放松，并复盘本周最神清气爽的夜晚规律。",
    },
  },
];
