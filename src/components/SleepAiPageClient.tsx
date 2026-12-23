"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Circle,
  Clock,
  Headphones,
  MessageSquare,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Square,
  Watch,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/data/translations";
import { getWearableById } from "@/data/wearables";
import {
  AI_QUICK_PROMPTS,
  generateSleepAiReply,
  type AiReply,
} from "@/data/sleepAiData";
import {
  useSleepDiaryStorage,
  useWearableStorage,
} from "@/hooks/useSleepStorage";
import Navbar from "./Navbar";
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";

type AiTab = "chat" | "routine" | "diary";
type DayMood = "stress" | "caffeine" | "calm";
type SoundTrack = "tibetan" | "rain" | "theta";

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  reply?: AiReply;
}

const PAGE_COPY: Record<
  Locale,
  {
    kicker: string;
    titleThin: string;
    titleBold: string;
    lead: string;
    tabChat: string;
    tabRoutine: string;
    tabDiary: string;
    syncedLabel: string;
    notSyncedLabel: string;
    connectDeviceBtn: string;
    inspectDeviceBtn: string;
    welcomeMsg: string;
    quickTitle: string;
    inputPlaceholder: string;
    sendLabel: string;
    thinking: string;
    routineHeading: string;
    moodStress: string;
    moodCaffeine: string;
    moodCalm: string;
    audioHeading: string;
    audioLead: string;
    timerLabel: string;
    playBtn: string;
    stopBtn: string;
    diaryHeading: string;
    hoursLabel: string;
    energyLabel: string;
    habitsLabel: string;
    saveDiaryBtn: string;
    savedToast: string;
    patternHeading: string;
    recentHeading: string;
    resetDiaryBtn: string;
    disclaimer: string;
  }
> = {
  th: {
    kicker: "SON SLEEP AI · POWERED BY WOBR AI & DEEP PEACE",
    titleThin: "โค้ชการนอน AI ส่วนตัว ",
    titleBold: "ตลอด 24 ชม.",
    lead: "ปรึกษาปัญหาการนอนแบบเรียลไทม์ จัดแผนก่อนนอนตามสภาพร่างกายวันนี้ เปิดเสียงบำบัดพร้อมตัวตั้งเวลาปิด และบันทึก Sleep Diary ในที่เดียว",
    tabChat: "1. คุยกับ AI Sleep Coach",
    tabRoutine: "2. แผนคืนนี้ & เสียงบำบัด",
    tabDiary: "3. เช็กอินตอนเช้า & Diary",
    syncedLabel: "ซิงก์ข้อมูลอยู่กับ",
    notSyncedLabel: "ยังไม่ได้เชื่อมอุปกรณ์สุขภาพ",
    connectDeviceBtn: "เชื่อม Smartwatch / EEG",
    inspectDeviceBtn: "ดูแดชบอร์ดอุปกรณ์",
    welcomeMsg:
      "สวัสดีครับ SON Sleep AI พร้อมช่วยดูแลการนอนคืนนี้ให้คุณแล้ว เลือกคำถามด่วนด้านล่าง หรือพิมพ์อาการที่เจอตอนนี้ได้เลยนะครับ",
    quickTitle: "คำถามด่วนยอดฮิตคืนนี้",
    inputPlaceholder: "พิมพ์ปัญหาการนอนของคุณ เช่น ตื่นตี 3, ดื่มกาแฟบ่าย, เครียดงาน...",
    sendLabel: "ส่ง",
    thinking: "SON Sleep AI กำลังวิเคราะห์...",
    routineHeading: "แผนก่อนนอนคืนนี้ (เลือกสภาพวันของคุณ)",
    moodStress: "งานหนัก / เครียดสะสม",
    moodCaffeine: "ดื่มกาแฟช้า / กินดึก",
    moodCalm: "วันสบาย ๆ อยากหลับลึก",
    audioHeading: "เครื่องเล่นเสียงผ่อนคลาย + Sleep Timer",
    audioLead: "สังเคราะห์คลื่นเสียงนุ่มนวลผ่าน Web Audio พร้อมตั้งเวลาปิดอัตโนมัติ",
    timerLabel: "ตั้งเวลาปิดอัตโนมัติ",
    playBtn: "เปิดเสียงผ่อนคลาย",
    stopBtn: "หยุดเสียง",
    diaryHeading: "เช็กอินตอนเช้า (10 วินาที)",
    hoursLabel: "เมื่อคืนหลับไปประมาณกี่ชั่วโมง?",
    energyLabel: "ตื่นเช้านี้สดชื่นระดับไหน?",
    habitsLabel: "เมื่อวานคุณทำข้อไหนบ้าง?",
    saveDiaryBtn: "บันทึก & อัปเดตแนวโน้ม",
    savedToast: "บันทึกเข้า Sleep Diary เรียบร้อยแล้ว!",
    patternHeading: "AI Pattern Insight ของคุณ",
    recentHeading: "ประวัติ Sleep Diary ล่าสุด",
    resetDiaryBtn: "รีเซ็ตตัวอย่าง",
    disclaimer:
      "* SON Sleep AI เป็นผู้ช่วยแนะนำพฤติกรรมและสุขภาวะการนอนเบื้องต้นภายใต้แนวคิด WOBR AI & DEEP PEACE ไม่ใช่การวินิจฉัยหรือรักษาโรคทางการแพทย์",
  },
  en: {
    kicker: "SON SLEEP AI · POWERED BY WOBR AI & DEEP PEACE",
    titleThin: "Your 24/7 Personal ",
    titleBold: "AI Sleep Coach",
    lead: "Chat through tonight’s sleep hurdles, generate an adaptive wind-down plan, play ambient audio with a Sleep Timer, and log your morning check-in.",
    tabChat: "1. AI Sleep Coach Chat",
    tabRoutine: "2. Tonight & Audio Player",
    tabDiary: "3. Morning Check-In & Diary",
    syncedLabel: "Synced context",
    notSyncedLabel: "No wearable paired yet",
    connectDeviceBtn: "Connect Wearable / EEG",
    inspectDeviceBtn: "Open Device Telemetry",
    welcomeMsg:
      "Hello—SON Sleep AI is ready to help you unwind tonight. Tap a quick prompt below or type what’s keeping you awake.",
    quickTitle: "Quick Nightly Prompts",
    inputPlaceholder: "Ask about sleep e.g. waking at 3 AM, late coffee, racing mind...",
    sendLabel: "Send",
    thinking: "SON Sleep AI is analyzing...",
    routineHeading: "Adaptive Tonight Routine (Choose Your Day)",
    moodStress: "Heavy Work / High Stress",
    moodCaffeine: "Late Coffee / Heavy Meal",
    moodCalm: "Balanced Day · Deep Rest",
    audioHeading: "Bedtime Soundscape Player + Sleep Timer",
    audioLead: "Pure Web Audio soothing soundscapes with automatic shutoff countdown",
    timerLabel: "Auto Sleep Timer",
    playBtn: "Play Soundscape",
    stopBtn: "Stop Audio",
    diaryHeading: "10-Second Morning Check-In",
    hoursLabel: "Approximate sleep duration last night",
    energyLabel: "Morning freshness rating",
    habitsLabel: "Habits completed yesterday",
    saveDiaryBtn: "Save & Update Insights",
    savedToast: "Logged to your Sleep Diary!",
    patternHeading: "Your AI Sleep Pattern Insight",
    recentHeading: "Recent Sleep Diary",
    resetDiaryBtn: "Reset Sample",
    disclaimer:
      "* SON Sleep AI provides lifestyle & sleep-habit coaching powered by WOBR AI & DEEP PEACE; it does not diagnose or treat medical sleep disorders.",
  },
  zh: {
    kicker: "SON SLEEP AI · WOBR AI 与 DEEP PEACE 驱动",
    titleThin: "您的 24 小时专属 ",
    titleBold: "AI 睡眠教练",
    lead: "实时咨询睡前困扰、按当日状态生成晚安流程、播放助眠音景并定时关闭，以及 10 秒晨间睡眠打卡。",
    tabChat: "1. AI 睡眠教练对话",
    tabRoutine: "2. 今晚计划与助眠音景",
    tabDiary: "3. 晨间打卡与睡眠日记",
    syncedLabel: "已同步设备数据",
    notSyncedLabel: "暂未连接穿戴设备",
    connectDeviceBtn: "连接手表 / EEG",
    inspectDeviceBtn: "查看设备面板",
    welcomeMsg:
      "您好！SON Sleep AI 已就绪。点击下方常见问题，或直接输入今晚困扰您的睡眠状况。",
    quickTitle: "今晚常见提问",
    inputPlaceholder: "输入您的睡眠困扰，如：凌晨 3 点醒、喝了晚咖啡、工作焦虑...",
    sendLabel: "发送",
    thinking: "SON Sleep AI 正在分析...",
    routineHeading: "今晚自适应睡前流程（选择今日状态）",
    moodStress: "工作繁重 / 压力偏高",
    moodCaffeine: "午后喝咖啡 / 晚餐偏晚",
    moodCalm: "状态平稳 · 追求深睡",
    audioHeading: "睡前助眠音景播放器 + 定时关闭",
    audioLead: "浏览器原生柔和声景合成，入睡后自动停止播放",
    timerLabel: "定时关闭",
    playBtn: "播放助眠音景",
    stopBtn: "停止播放",
    diaryHeading: "10 秒晨间状态打卡",
    hoursLabel: "昨晚大约睡了多久？",
    energyLabel: "今晨清醒精力评分",
    habitsLabel: "昨天完成了哪些好眠习惯？",
    saveDiaryBtn: "保存并更新洞察",
    savedToast: "已记录至您的睡眠日记！",
    patternHeading: "AI 睡眠规律洞察",
    recentHeading: "近期睡眠日记",
    resetDiaryBtn: "重置示例",
    disclaimer:
      "* SON Sleep AI 仅提供生活方式与睡眠习惯指导，不替代专业医疗诊断或治疗。",
  },
};

const HABIT_OPTIONS: { id: string; label: Record<Locale, string> }[] = [
  { id: "no-caffeine", label: { th: "งดกาแฟหลังบ่าย 2", en: "No late caffeine", zh: "午后 2 点后无咖啡因" } },
  { id: "screen-off", label: { th: "วางจอก่อนนอน", en: "Screen-free dusk", zh: "睡前远离屏幕" } },
  { id: "breathwork", label: { th: "ฝึกหายใจ 4-7-8", en: "4-7-8 Breathwork", zh: "4-7-8 呼吸练习" } },
  { id: "exercise", label: { th: "ออกกำลังกายเบา ๆ", en: "Light movement", zh: "日间适度运动" } },
];

const ROUTINE_PRESETS: Record<
  DayMood,
  { time: string; title: Record<Locale, string>; note: Record<Locale, string> }[]
> = {
  stress: [
    {
      time: "21:45",
      title: { th: "Brain Dump วางเรื่องงานลงกระดาษ", en: "2-Min Work Brain Dump", zh: "2 分钟工作思绪清仓" },
      note: { th: "เขียนงานค้าง 3 ข้อไว้ทำพรุ่งนี้แล้วปิดโน้ตบุ๊กทันที", en: "List tomorrow’s top 3 items and close work devices.", zh: "写下明日 3 项要事，彻底合上工作设备。" },
    },
    {
      time: "22:10",
      title: { th: "ยืดคอ บ่า ไหล่ + กดจุดขมับ 5 นาที", en: "Neck Stretch & Temple Release", zh: "肩颈拉伸与太阳穴轻压" },
      note: { th: "คลายความตึงกล้ามเนื้อที่สะสมจากการประชุมทั้งวัน", en: "Release desk tension before getting into bed.", zh: "缓解一整天伏案与会议积累的紧绷。" },
    },
    {
      time: "22:30",
      title: { th: "ฝึกหายใจ 4-7-8 (5 รอบ) + กลิ่นลาเวนเดอร์", en: "5 Cycles of 4-7-8 + Lavender", zh: "5 组 4-7-8 呼吸 + 薰衣草" },
      note: { th: "ลดคลื่นสมอง Beta และดึงอัตราหัวใจลงสู่โซนพักผ่อน", en: "Downshift active Beta waves toward calm Alpha.", zh: "平复活跃 Beta 波，切换至副交感放松。" },
    },
    {
      time: "22:50",
      title: { th: "เปิดเสียงขันทิเบต + ตั้ง Timer 30 นาที", en: "Tibetan Drone + 30-Min Timer", zh: "颂钵声景 + 30 分钟定时" },
      note: { th: "ปิดไฟมืดสนิทแล้วปล่อยให้ร่างกายไหลสู่ Deep Sleep", en: "Lights out and drift gently into Deep Rest.", zh: "关灯闭眼，自然沉入深度好眠。" },
    },
  ],
  caffeine: [
    {
      time: "21:30",
      title: { th: "หยุดอาหารและน้ำปริมาณมาก", en: "Finish Snacks & Taper Fluids", zh: "停止进食与大量饮水" },
      note: { th: "ลดภาระกระเพาะและป้องกันการตื่นเข้าห้องน้ำตอนตี 3", en: "Ease overnight digestion and avoid 3 AM wakeups.", zh: "减轻消化负担，避免凌晨起夜。" },
    },
    {
      time: "22:00",
      title: { th: "อาบน้ำอุ่น + หรี่ไฟเป็นโทนวอร์ม", en: "Warm Shower & Amber Light", zh: "温水淋浴与暖色微光" },
      note: { th: "ช่วยให้อุณหภูมิแกนกลางลดลงหลังอาบน้ำ ส่งสัญญาณง่วง", en: "Post-shower thermal drop signals melatonin onset.", zh: "浴后核心体温自然下降，诱导困意。" },
    },
    {
      time: "22:30",
      title: { th: "จิบชาคาโมมายล์อุ่น 1/2 แก้ว", en: "Half-Cup Warm Chamomile", zh: "半杯温热洋甘菊茶" },
      note: { th: "สาร Apigenin ช่วยปลอบสมองแม้ยังมีคาเฟอีนตกค้างเล็กน้อย", en: "Gentle botanical calm without heavy fluids.", zh: "天然芹菜素温和舒缓残余兴奋感。" },
    },
    {
      time: "22:55",
      title: { th: "Body Scan + เสียงฝนยามค่ำ", en: "Body Scan + Soft Night Rain", zh: "全身扫描 + 夜间轻雨声" },
      note: { th: "ไม่ฝืนหลับ แค่พักร่างกายให้สบายที่สุด", en: "Zero sleep pressure—focus purely on physical ease.", zh: "不强迫入睡，仅专注全身松弛。" },
    },
  ],
  calm: [
    {
      time: "22:00",
      title: { th: "Digital Sunset วางมือถือนอกระยะเอื้อม", en: "Digital Sunset · Phone Away", zh: "数字日落 · 手机远离床头" },
      note: { th: "ลดแสงสีฟ้า 45–60 นาทีเพื่อถนอมเมลาโทนินธรรมชาติ", en: "Protect natural melatonin with a screen-free hour.", zh: "睡前远离蓝光，守护自然褪黑素。" },
    },
    {
      time: "22:20",
      title: { th: "จิบชาคาโมมายล์หรือกีวี 1 ผล", en: "Chamomile Tea or Fresh Kiwi", zh: "洋甘菊热茶或 1 颗猕猴桃" },
      note: { th: "เติมสารอาหารอ่อนโยนช่วยสนับสนุนวงจรหลับลึก", en: "Light serotonin & apigenin support.", zh: "温和补充助眠营养与仪式感。" },
    },
    {
      time: "22:40",
      title: { th: "หายใจ 4-7-8 เบา ๆ 3 รอบ", en: "3 Gentle 4-7-8 Cycles", zh: "3 组轻柔 4-7-8 呼吸" },
      note: { th: "รักษาวินัยการนอนเพื่อให้ HRV สูงสม่ำเสมอ", en: "Lock in consistent overnight HRV recovery.", zh: "巩固每晚稳定的 HRV 恢复曲线。" },
    },
    {
      time: "22:55",
      title: { th: "คลื่น Theta + ตั้งเวลาปิด 15 นาที", en: "Deep Theta Hum · 15-Min Timer", zh: "Theta 舒缓声波 · 15 分钟定时" },
      note: { th: "เข้านอนตรงเวลาเดิม ตื่นมาสดชื่นเต็มพลัง", en: "Consistent lights-out for effortless waking.", zh: "固定作息入睡，明晨神清气爽。" },
    },
  ],
};

const SOUND_TRACKS: { id: SoundTrack; label: Record<Locale, string>; sub: string }[] = [
  { id: "tibetan", label: { th: "ขันทิเบตบำบัด", en: "Tibetan Bowl Drone", zh: "喜马拉雅颂钵" }, sub: "216 Hz Harmonic" },
  { id: "rain", label: { th: "เสียงฝนยามค่ำ", en: "Soft Night Rain", zh: "夜间轻雨声" }, sub: "Natural Rainfall & Drops" },
  { id: "theta", label: { th: "คลื่น Theta หลับลึก", en: "Deep Theta Pulse", zh: "Theta 深睡波" }, sub: "Calm Ambient Hum" },
];

function createRainRng(initialSeed: number): () => number {
  let seed = initialSeed;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function createSimpleBiquad(
  type: "lowpass" | "highpass",
  freq: number,
  q: number,
  sr: number
): (x: number) => number {
  const w0 = (2 * Math.PI * freq) / sr;
  const cosw0 = Math.cos(w0);
  const sinw0 = Math.sin(w0);
  const alpha = sinw0 / (2 * q);

  let b0: number;
  let b1: number;
  let b2: number;
  if (type === "lowpass") {
    b0 = (1 - cosw0) / 2;
    b1 = 1 - cosw0;
    b2 = (1 - cosw0) / 2;
  } else {
    b0 = (1 + cosw0) / 2;
    b1 = -(1 + cosw0);
    b2 = (1 + cosw0) / 2;
  }
  const a0 = 1 + alpha;
  const a1 = (-2 * cosw0) / a0;
  const a2 = (1 - alpha) / a0;
  b0 /= a0;
  b1 /= a0;
  b2 /= a0;

  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  return (x: number) => {
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
    return y;
  };
}

let cachedRainStereo: {
  sampleRate: number;
  left: Float32Array;
  right: Float32Array;
} | null = null;

/**
 * Generates an 8-second seamless stereo natural night-rain buffer using
 * multi-layer physical acoustics:
 * 1) Distant rain sheet on foliage (HPF 680 Hz -> LPF 3800 Hz, zero low wind rumble)
 * 2) Granular mid-distance raindrop patter (~105 drops/sec)
 * 3) Distinct foreground leaf/ledge impacts + subtle Minnaert water droplets
 */
function getNightRainStereo(sampleRate: number): {
  left: Float32Array;
  right: Float32Array;
} {
  if (cachedRainStereo && cachedRainStereo.sampleRate === sampleRate) {
    return { left: cachedRainStereo.left, right: cachedRainStereo.right };
  }

  const durationSec = 8;
  const totalSamples = sampleRate * durationSec;
  const xfadeLen = Math.floor(sampleRate * 0.08);
  const rand = createRainRng(91247);

  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  // Layer 1: Soft, cozy distant rainfall wash with seamless overlap crossfade
  const hpL = createSimpleBiquad("highpass", 680, 0.62, sampleRate);
  const lpL = createSimpleBiquad("lowpass", 3800, 0.58, sampleRate);
  const hpR = createSimpleBiquad("highpass", 680, 0.62, sampleRate);
  const lpR = createSimpleBiquad("lowpass", 3800, 0.58, sampleRate);

  let p0L = 0;
  let p1L = 0;
  let p0R = 0;
  let p1R = 0;

  const bedTotal = totalSamples + xfadeLen;
  const tailL = new Float32Array(xfadeLen);
  const tailR = new Float32Array(xfadeLen);
  const twoPiOverDur = (2 * Math.PI) / totalSamples;

  for (let i = 0; i < bedTotal; i++) {
    const wL = rand() * 2 - 1;
    p0L = 0.96 * p0L + wL * 0.08;
    p1L = 0.78 * p1L + wL * 0.22;
    const rawL = p0L + p1L + wL * 0.13;

    const wR = rand() * 2 - 1;
    p0R = 0.96 * p0R + wR * 0.08;
    p1R = 0.78 * p1R + wR * 0.22;
    const rawR = p0R + p1R + wR * 0.13;

    const phaseIdx = i % totalSamples;
    const swell =
      1 +
      0.04 * Math.sin(twoPiOverDur * phaseIdx) +
      0.025 * Math.sin(twoPiOverDur * 2 * phaseIdx + 1.4);

    const outL = lpL(hpL(rawL)) * 0.225 * swell;
    const outR = lpR(hpR(rawR)) * 0.225 * swell;

    if (i < totalSamples) {
      left[i] = outL;
      right[i] = outR;
    } else {
      const tIdx = i - totalSamples;
      tailL[tIdx] = outL;
      tailR[tIdx] = outR;
    }
  }

  for (let i = 0; i < xfadeLen; i++) {
    const t = i / xfadeLen;
    const fadeIn = Math.sin(t * Math.PI * 0.5);
    const fadeOut = Math.cos(t * Math.PI * 0.5);
    left[i] = left[i] * fadeIn + tailL[i] * fadeOut;
    right[i] = right[i] * fadeIn + tailR[i] * fadeOut;
  }

  // Layer 2: Granular medium-distance raindrop patter (~105 drops/sec)
  const midDrops = Math.floor(durationSec * 105);
  for (let d = 0; d < midDrops; d++) {
    const startIdx = Math.floor(rand() * totalSamples);
    const u = rand();
    const amp = 0.075 + 0.36 * u * u;
    const pan = rand() * 1.8 - 0.9;
    const gL = Math.cos(((pan + 1) * Math.PI) / 4) * amp;
    const gR = Math.sin(((pan + 1) * Math.PI) / 4) * amp;

    const decayRate = Math.exp(-1 / ((0.0018 + rand() * 0.0042) * sampleRate));
    const len = Math.floor((0.006 + rand() * 0.013) * sampleRate);
    const fDrop = 1300 + rand() * 3300;
    const w = (2 * Math.PI * fDrop) / sampleRate;
    const r = 0.82 + rand() * 0.1;
    const a1 = -2 * r * Math.cos(w);
    const a2 = r * r;

    let y1 = 0;
    let y2 = 0;
    let env = 1;
    for (let k = 0; k < len; k++) {
      const excite =
        k < 16 ? (rand() * 2 - 1) * (1 - k / 16) : (rand() * 2 - 1) * 0.06;
      const y = excite - a1 * y1 - a2 * y2;
      y2 = y1;
      y1 = y;
      const out = y * env * 0.21;
      env *= decayRate;
      const idx = (startIdx + k) % totalSamples;
      left[idx] += out * gL;
      right[idx] += out * gR;
    }
  }

  // Layer 3A: Close raindrops hitting wet foliage & veranda eaves
  const addLeafDrop = (startIdx: number, amp: number, pan: number) => {
    const gL = Math.cos(((pan + 1) * Math.PI) / 4) * amp;
    const gR = Math.sin(((pan + 1) * Math.PI) / 4) * amp;

    const fSplash = 1850 + rand() * 2700;
    const fThump = 460 + rand() * 440;
    const wS = (2 * Math.PI * fSplash) / sampleRate;
    const rS = 0.8 + rand() * 0.09;
    const a1S = -2 * rS * Math.cos(wS);
    const a2S = rS * rS;

    const wT = (2 * Math.PI * fThump) / sampleRate;
    const rT = 0.89 + rand() * 0.05;
    const a1T = -2 * rT * Math.cos(wT);
    const a2T = rT * rT;

    const decayS = Math.exp(-1 / ((0.002 + rand() * 0.0038) * sampleRate));
    const decayT = Math.exp(-1 / ((0.004 + rand() * 0.0055) * sampleRate));
    const len = Math.floor(0.024 * sampleRate);

    let y1S = 0;
    let y2S = 0;
    let y1T = 0;
    let y2T = 0;
    let envS = 1;
    let envT = 1;

    for (let k = 0; k < len; k++) {
      const tri = k < 7 ? k / 7 : k < 14 ? (14 - k) / 7 : 0;
      const imp = k < 14 ? (rand() * 2 - 1) * tri : (rand() * 2 - 1) * 0.035;
      const s = imp - a1S * y1S - a2S * y2S;
      y2S = y1S;
      y1S = s;

      const tSig = (k < 22 ? imp * 0.65 : 0) - a1T * y1T - a2T * y2T;
      y2T = y1T;
      y1T = tSig;

      const out = s * envS * 0.22 + tSig * envT * 0.13;
      envS *= decayS;
      envT *= decayT;

      const idx = (startIdx + k) % totalSamples;
      left[idx] += out * gL;
      right[idx] += out * gR;
    }
  };

  // Layer 3B: Whisper-gentle wet-surface / puddle Minnaert droplets
  const addWaterDrop = (startIdx: number, amp: number, pan: number) => {
    const gL = Math.cos(((pan + 1) * Math.PI) / 4) * amp;
    const gR = Math.sin(((pan + 1) * Math.PI) / 4) * amp;

    const f0 = 920 + rand() * 1180;
    const fEnd = f0 * (1.3 + rand() * 0.26);
    const dur = 0.013 + rand() * 0.01;
    const tau = dur * 0.28;
    const len = Math.floor(dur * sampleRate);
    let phase = 0;

    const fKiss = 2600 + rand() * 2000;
    const wK = (2 * Math.PI * fKiss) / sampleRate;
    const a1K = -2 * 0.8 * Math.cos(wK);
    const a2K = 0.64;
    let k1 = 0;
    let k2 = 0;

    for (let k = 0; k < len; k++) {
      const t = k / sampleRate;
      const p = t / dur;
      const instFreq = f0 + (fEnd - f0) * Math.sqrt(p);
      phase += (2 * Math.PI * instFreq) / sampleRate;

      const attack = t < 0.0018 ? t / 0.0018 : 1;
      const env = attack * Math.exp(-t / tau);

      const kissIn = k < 14 ? rand() * 2 - 1 : 0;
      const kiss = kissIn - a1K * k1 - a2K * k2;
      k2 = k1;
      k1 = kiss;
      const kissEnv = Math.exp(-t / 0.0016);

      const sig = Math.sin(phase) * env * 0.23 + kiss * kissEnv * 0.095;
      const idx = (startIdx + k) % totalSamples;
      left[idx] += sig * gL;
      right[idx] += sig * gR;
    }
  };

  const closeLeafCount = Math.floor(durationSec * 13.5);
  for (let d = 0; d < closeLeafCount; d++) {
    const startIdx = Math.floor(rand() * totalSamples);
    const pan = rand() * 1.75 - 0.875;
    const amp = 0.26 + rand() * 0.44;
    addLeafDrop(startIdx, amp, pan);

    if (rand() < 0.24) {
      const offset = Math.floor((0.05 + rand() * 0.12) * sampleRate);
      addLeafDrop(
        (startIdx + offset) % totalSamples,
        amp * (0.45 + rand() * 0.32),
        Math.max(-0.9, Math.min(0.9, pan + (rand() - 0.5) * 0.22))
      );
    }
  }

  let cursor = Math.floor(0.35 * sampleRate);
  while (cursor < totalSamples - sampleRate * 0.2) {
    const pan = rand() * 1.55 - 0.775;
    const amp = 0.16 + rand() * 0.2;
    addWaterDrop(cursor, amp, pan);

    const echoDelay = Math.floor((0.02 + rand() * 0.018) * sampleRate);
    addWaterDrop((cursor + echoDelay) % totalSamples, amp * 0.16, -pan * 0.45);

    const gapSec = rand() < 0.22 ? 0.15 + rand() * 0.16 : 0.34 + rand() * 0.56;
    cursor += Math.floor(gapSec * sampleRate);
  }

  // Final cozy tone shaping: strip sub-260 Hz (zero wind rumble) + smooth warm top
  const finalHpL = createSimpleBiquad("highpass", 260, 0.7, sampleRate);
  const finalHpR = createSimpleBiquad("highpass", 260, 0.7, sampleRate);
  const finalLpL = createSimpleBiquad("lowpass", 5600, 0.68, sampleRate);
  const finalLpR = createSimpleBiquad("lowpass", 5600, 0.68, sampleRate);

  let peak = 0;
  for (let i = 0; i < totalSamples; i++) {
    left[i] = finalLpL(finalHpL(left[i]));
    right[i] = finalLpR(finalHpR(right[i]));
    const m = Math.max(Math.abs(left[i]), Math.abs(right[i]));
    if (m > peak) peak = m;
  }

  const norm = peak > 0 ? 0.8 / peak : 1;
  for (let i = 0; i < totalSamples; i++) {
    left[i] = Math.tanh(left[i] * norm * 1.3) * 0.8;
    right[i] = Math.tanh(right[i] * norm * 1.3) * 0.8;
  }

  cachedRainStereo = { sampleRate, left, right };
  return { left, right };
}

function createSoundscapeHandle(
  track: SoundTrack
): { ctx: AudioContext; stop: () => void } | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    void ctx.resume().catch(() => {});

    const master = ctx.createGain();
    const targetGain = track === "rain" ? 0.28 : 0.08;
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(targetGain, ctx.currentTime + 1.2);
    master.connect(ctx.destination);

    const stopCallbacks: (() => void)[] = [];
    let stopped = false;

    if (track === "rain") {
      const { left, right } = getNightRainStereo(ctx.sampleRate);
      const buffer = ctx.createBuffer(2, left.length, ctx.sampleRate);
      buffer.getChannelData(0).set(left);
      buffer.getChannelData(1).set(right);

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(master);
      src.start();
      stopCallbacks.push(() => {
        try {
          src.stop();
        } catch {
          // Already stopped
        }
      });

      // Live non-repeating foreground water-droplet accents so long timers stay organic
      const liveRand = createRainRng(
        Math.floor((ctx.currentTime * 10000 + 3719) % 2147483640) + 1
      );
      const dropIntervalId = window.setInterval(() => {
        if (stopped || ctx.state !== "running") return;
        if (liveRand() > 0.45) return;

        const now = ctx.currentTime + liveRand() * 0.18;
        const f0 = 960 + liveRand() * 1100;
        const dur = 0.016 + liveRand() * 0.011;

        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f0, now);
        osc.frequency.exponentialRampToValueAtTime(
          f0 * (1.32 + liveRand() * 0.24),
          now + dur
        );

        const dropAmp = 0.028 + liveRand() * 0.032;
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(dropAmp, now + 0.002);
        env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(env);
        if (typeof ctx.createStereoPanner === "function") {
          const panner = ctx.createStereoPanner();
          panner.pan.setValueAtTime(liveRand() * 1.5 - 0.75, now);
          env.connect(panner);
          panner.connect(master);
        } else {
          env.connect(master);
        }

        osc.start(now);
        osc.stop(now + dur + 0.005);
      }, 520);

      stopCallbacks.push(() => window.clearInterval(dropIntervalId));
    } else {
      const freqs = track === "tibetan" ? [216, 324, 432] : [136.1, 142.1];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.value = idx === 0 ? 0.55 : 0.25;
        osc.connect(g);
        g.connect(master);
        osc.start();
        stopCallbacks.push(() => {
          try {
            osc.stop();
          } catch {
            // Already stopped
          }
        });
      });
    }

    return {
      ctx,
      stop: () => {
        if (stopped) return;
        stopped = true;
        stopCallbacks.forEach((fn) => fn());
      },
    };
  } catch {
    return null;
  }
}

export default function SleepAiPageClient() {
  const { locale } = useLocale();
  const searchParams = useSearchParams();
  const c = PAGE_COPY[locale];

  const [connectedId] = useWearableStorage();
  const activeDevice = getWearableById(connectedId);
  const { entries, addEntry, resetDiary } = useSleepDiaryStorage();

  const [activeTab, setActiveTab] = useState<AiTab>("chat");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [thinking, setThinking] = useState(false);
  const handledPromptRef = useRef<string | null>(null);
  const idCounterRef = useRef(0);

  // Tonight routine & audio player state
  const [dayMood, setDayMood] = useState<DayMood>("stress");
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);
  const [soundTrack, setSoundTrack] = useState<SoundTrack>("tibetan");
  const [timerMins, setTimerMins] = useState(15);
  const [playingAudio, setPlayingAudio] = useState(false);
  const [remainingSecs, setRemainingSecs] = useState(15 * 60);
  const audioNodesRef = useRef<{ ctx: AudioContext; stop: () => void } | null>(null);

  // Morning check-in state
  const [hours, setHours] = useState(7.5);
  const [energy, setEnergy] = useState(4);
  const [selectedHabits, setSelectedHabits] = useState<string[]>([
    "no-caffeine",
    "screen-off",
  ]);
  const [savedNotice, setSavedNotice] = useState(false);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    idCounterRef.current += 1;
    const uid = `u-${idCounterRef.current}`;
    const userMsg: ChatMessage = {
      id: uid,
      sender: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setThinking(true);

    window.setTimeout(() => {
      idCounterRef.current += 1;
      const reply = generateSleepAiReply(trimmed, locale, activeDevice);
      const aiMsg: ChatMessage = {
        id: `a-${idCounterRef.current}`,
        sender: "ai",
        text: reply.text,
        reply,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setThinking(false);
    }, 450);
  };

  // Auto-trigger prompt if arrived from Home quick-ask pill (/sleep-ai?prompt=awake-1am)
  useEffect(() => {
    const promptId = searchParams.get("prompt");
    if (!promptId || handledPromptRef.current === promptId) return;
    const found = AI_QUICK_PROMPTS.find((p) => p.id === promptId);
    if (!found) return;
    handledPromptRef.current = promptId;
    const queryText = found.query[locale];
    const timer = window.setTimeout(() => {
      const reply = generateSleepAiReply(queryText, locale, activeDevice);
      setMessages([
        { id: `u-init-${promptId}`, sender: "user", text: queryText },
        { id: `a-init-${promptId}`, sender: "ai", text: reply.text, reply },
      ]);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [searchParams, locale, activeDevice]);

  // Stop Web Audio cleanly
  const stopAudioEngine = () => {
    if (audioNodesRef.current) {
      try {
        audioNodesRef.current.stop();
        audioNodesRef.current.ctx.close();
      } catch {
        // Ignore close errors
      }
      audioNodesRef.current = null;
    }
    setPlayingAudio(false);
  };

  const startAudioEngine = (track: SoundTrack) => {
    stopAudioEngine();
    const handle = createSoundscapeHandle(track);
    if (!handle) return;
    audioNodesRef.current = handle;
    setRemainingSecs(timerMins * 60);
    setPlayingAudio(true);
  };

  useEffect(() => {
    return () => {
      if (audioNodesRef.current) {
        try {
          audioNodesRef.current.stop();
          audioNodesRef.current.ctx.close();
        } catch {
          // Ignore
        }
      }
    };
  }, []);

  useEffect(() => {
    if (!playingAudio) return;
    const id = window.setInterval(() => {
      setRemainingSecs((prev) => {
        if (prev <= 1) {
          stopAudioEngine();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [playingAudio]);

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendPrompt(inputText);
  };

  const handleSaveDiary = (e: FormEvent) => {
    e.preventDefault();
    const today = new Date();
    const label = today.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    });
    idCounterRef.current += 1;
    addEntry({
      id: `d-${idCounterRef.current}`,
      dateLabel: label,
      hours,
      energy,
      habits: selectedHabits,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const toggleHabit = (id: string) => {
    setSelectedHabits((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleRoutineStep = (time: string) => {
    const key = `${dayMood}-${time}`;
    setCheckedSteps((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const avgHours = (
    entries.reduce((sum, item) => sum + item.hours, 0) / entries.length
  ).toFixed(1);
  const avgEnergy = (
    entries.reduce((sum, item) => sum + item.energy, 0) / entries.length
  ).toFixed(1);
  const bestNightsWithNoCaf = entries.filter(
    (e) => e.habits.includes("no-caffeine") && e.energy >= 4
  ).length;

  const openReserve = (pkg?: string) => {
    setModalMode("member");
    setSelectedPackage(pkg);
    setModalOpen(true);
  };

  const openSponsor = () => {
    setModalMode("sponsor");
    setSelectedPackage(undefined);
    setModalOpen(true);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <>
      <Navbar onOpenReserve={openReserve} />
      <PageNavBar
        currentLabel={{
          th: "SON Sleep AI",
          en: "SON Sleep AI",
          zh: "SON 睡眠 AI",
        }}
      />

      <main className="subpage-main">
        {/* Clean Compact Hero */}
        <section className="subpage-hero compact">
          <div className="container subpage-hero-grid">
            <div>
              <span className="kicker">{c.kicker}</span>
              <h1 className="section-title">
                <span className="w-thin">{c.titleThin}</span>
                <strong>{c.titleBold}</strong>
              </h1>
              <p className="section-lead">{c.lead}</p>

              {/* Synced Wearable Context Strip */}
              <div className="active-device-banner">
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <Watch size={18} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                      {activeDevice ? c.syncedLabel : c.notSyncedLabel}
                    </div>
                    <div style={{ fontSize: "0.94rem", fontWeight: 600 }}>
                      {activeDevice
                        ? `${activeDevice.name} · Score ${activeDevice.score}`
                        : "Apple Watch · Garmin · Oura · Fitbit · EEG"}
                    </div>
                  </div>
                </div>
                <Link
                  href={activeDevice ? `/devices/${activeDevice.id}` : "/devices"}
                  className="btn-secondary"
                  style={{ padding: "0.55rem 0.95rem", fontSize: "0.82rem" }}
                >
                  {activeDevice ? c.inspectDeviceBtn : c.connectDeviceBtn}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-eeg-tech.webp"
                alt="Son Yuke with EEG neuro-feedback and SON Sleep AI technology"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
          </div>
        </section>

        {/* Focused 3-Tab SON Sleep AI Workspace */}
        <section className="section">
          <div className="container">
            <div className="mode-pill-row" role="tablist" style={{ marginBottom: "1.75rem" }}>
              <button
                id="ai-page-tab-chat"
                type="button"
                role="tab"
                aria-selected={activeTab === "chat"}
                className={`mode-pill ${activeTab === "chat" ? "active" : ""}`}
                onClick={() => setActiveTab("chat")}
              >
                <MessageSquare size={14} />
                {c.tabChat}
              </button>
              <button
                id="ai-page-tab-routine"
                type="button"
                role="tab"
                aria-selected={activeTab === "routine"}
                className={`mode-pill ${activeTab === "routine" ? "active" : ""}`}
                onClick={() => setActiveTab("routine")}
              >
                <Headphones size={14} />
                {c.tabRoutine}
              </button>
              <button
                id="ai-page-tab-diary"
                type="button"
                role="tab"
                aria-selected={activeTab === "diary"}
                className={`mode-pill ${activeTab === "diary" ? "active" : ""}`}
                onClick={() => setActiveTab("diary")}
              >
                <BookOpen size={14} />
                {c.tabDiary} ({entries.length})
              </button>
            </div>

            {/* TAB 1: Interactive AI Sleep Coach Chat */}
            {activeTab === "chat" && (
              <div className="ai-chat-shell">
                {/* Quick Prompt Chips */}
                <div>
                  <div style={{ fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.14em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                    {c.quickTitle}
                  </div>
                  <div className="ai-prompt-chips">
                    {AI_QUICK_PROMPTS.map((item) => (
                      <button
                        key={item.id}
                        id={`ai-quick-${item.id}`}
                        type="button"
                        className="ai-chip-btn"
                        disabled={thinking}
                        onClick={() => sendPrompt(item.query[locale])}
                      >
                        <Sparkles size={13} style={{ color: "var(--gold)", flexShrink: 0 }} />
                        <span>{item.label[locale]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Transcript Box */}
                <div className="ai-chat-feed" id="ai-chat-feed">
                  {/* Welcome Bubble */}
                  <div className="chat-bubble ai">
                    <div className="chat-avatar">
                      <Bot size={16} />
                    </div>
                    <div className="chat-body">
                      <div className="chat-sender">SON Sleep AI · WOBR AI</div>
                      <p>{c.welcomeMsg}</p>
                    </div>
                  </div>

                  {messages.map((msg) => (
                    <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                      {msg.sender === "ai" && (
                        <div className="chat-avatar">
                          {msg.reply?.isMedicalNotice ? (
                            <ShieldAlert size={16} />
                          ) : (
                            <Bot size={16} />
                          )}
                        </div>
                      )}
                      <div className={`chat-body ${msg.reply?.isMedicalNotice ? "medical" : ""}`}>
                        {msg.sender === "ai" && (
                          <div className="chat-sender">SON Sleep AI</div>
                        )}
                        <p>{msg.text}</p>

                        {msg.reply?.steps && (
                          <ul className="chat-step-list">
                            {msg.reply.steps.map((st) => (
                              <li key={st}>
                                <CheckCircle2 size={14} style={{ color: "var(--gold)", flexShrink: 0, marginTop: "0.22rem" }} />
                                <span>{st}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {msg.reply?.action && (
                          <Link
                            href={msg.reply.action.href}
                            className="btn-secondary"
                            style={{ marginTop: "0.85rem", padding: "0.52rem 0.95rem", fontSize: "0.82rem" }}
                          >
                            {msg.reply.action.label[locale]}
                            <ArrowRight size={14} />
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}

                  {thinking && (
                    <div className="chat-bubble ai">
                      <div className="chat-avatar">
                        <span className="wearable-spinner" />
                      </div>
                      <div className="chat-body">
                        <p style={{ color: "var(--text-muted)" }}>{c.thinking}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat Input Bar */}
                <form className="ai-chat-form" onSubmit={handleChatSubmit}>
                  <input
                    id="ai-chat-input"
                    type="text"
                    className="form-input"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={c.inputPlaceholder}
                  />
                  <button
                    id="ai-chat-send"
                    type="submit"
                    className="btn-primary"
                    disabled={thinking || !inputText.trim()}
                    style={{ padding: "0.72rem 1.35rem", flexShrink: 0 }}
                  >
                    <Send size={15} />
                    <span>{c.sendLabel}</span>
                  </button>
                </form>
              </div>
            )}

            {/* TAB 2: Adaptive Tonight Routine + Real Web Audio Bedtime Player */}
            {activeTab === "routine" && (
              <div className="ai-grid" style={{ marginTop: 0 }}>
                {/* Left: Adaptive Routine */}
                <div className="ai-panel">
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 600 }}>
                    {c.routineHeading}
                  </h2>

                  <div className="mode-pill-row" style={{ marginTop: "1rem" }}>
                    {(
                      [
                        { id: "stress", label: c.moodStress },
                        { id: "caffeine", label: c.moodCaffeine },
                        { id: "calm", label: c.moodCalm },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        id={`ai-mood-${m.id}`}
                        type="button"
                        className={`mode-pill ${dayMood === m.id ? "active" : ""}`}
                        onClick={() => setDayMood(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: "grid", gap: "0.65rem" }}>
                    {ROUTINE_PRESETS[dayMood].map((step) => {
                      const key = `${dayMood}-${step.time}`;
                      const done = checkedSteps.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          className={`plan-day-card ${done ? "checked" : ""}`}
                          onClick={() => toggleRoutineStep(step.time)}
                        >
                          <div style={{ color: done ? "var(--gold-light)" : "var(--text-muted)", marginTop: "0.15rem", flexShrink: 0 }}>
                            {done ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                          </div>
                          <div>
                            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--gold)" }}>
                              {step.time}
                            </div>
                            <div style={{ fontSize: "0.96rem", fontWeight: 600, color: "var(--text-primary)", marginTop: "0.1rem" }}>
                              {step.title[locale]}
                            </div>
                            <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
                              {step.note[locale]}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Real Synthesized Bedtime Audio Player + Sleep Timer */}
                <div className="sleep-ai-device">
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--gold)", fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                      <Headphones size={15} />
                      <span>BEDTIME SOUNDSCAPE · LIVE AUDIO</span>
                    </div>
                    <h2 style={{ fontSize: "1.35rem", fontWeight: 600, marginTop: "0.35rem" }}>
                      {c.audioHeading}
                    </h2>
                    <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                      {c.audioLead}
                    </p>
                  </div>

                  <div style={{ display: "grid", gap: "0.6rem" }}>
                    {SOUND_TRACKS.map((track) => {
                      const selected = soundTrack === track.id;
                      return (
                        <button
                          key={track.id}
                          id={`ai-track-${track.id}`}
                          type="button"
                          className={`wearable-option ${selected ? "connected" : ""}`}
                          onClick={() => {
                            setSoundTrack(track.id);
                            if (playingAudio) startAudioEngine(track.id);
                          }}
                        >
                          <div>
                            <div style={{ fontSize: "0.94rem", fontWeight: 600 }}>
                              {track.label[locale]}
                            </div>
                            <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
                              {track.sub}
                            </div>
                          </div>
                          {selected && (
                            <span className="wearable-status-badge">
                              {playingAudio ? "Playing" : "Selected"}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "0.55rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                        <Clock size={14} style={{ color: "var(--gold)" }} />
                        {c.timerLabel}
                      </span>
                      <strong style={{ color: "var(--gold-light)", fontSize: "1rem" }}>
                        {playingAudio ? formatTimer(remainingSecs) : `${timerMins}:00`}
                      </strong>
                    </div>

                    <div className="mode-pill-row" style={{ marginBottom: 0 }}>
                      {[15, 30, 45].map((mins) => (
                        <button
                          key={mins}
                          id={`ai-timer-${mins}`}
                          type="button"
                          className={`mode-pill ${timerMins === mins ? "active" : ""}`}
                          onClick={() => {
                            setTimerMins(mins);
                            setRemainingSecs(mins * 60);
                          }}
                        >
                          {mins} min
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    id="ai-audio-toggle"
                    type="button"
                    className="btn-primary"
                    style={{ width: "100%" }}
                    onClick={() =>
                      playingAudio ? stopAudioEngine() : startAudioEngine(soundTrack)
                    }
                  >
                    {playingAudio ? <Square size={15} /> : <Play size={15} />}
                    <span>{playingAudio ? c.stopBtn : c.playBtn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: 10-Second Morning Check-In & Sleep Diary */}
            {activeTab === "diary" && (
              <div className="ai-grid" style={{ marginTop: 0 }}>
                {/* Morning Check-In Form */}
                <form className="ai-panel" onSubmit={handleSaveDiary}>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 600 }}>
                    {c.diaryHeading}
                  </h2>

                  <div style={{ marginTop: "1.25rem" }}>
                    <div className="slider-header">
                      <span style={{ color: "var(--text-secondary)" }}>{c.hoursLabel}</span>
                      <strong style={{ color: "var(--gold-light)", fontSize: "1.15rem" }}>
                        {hours.toFixed(1)}h
                      </strong>
                    </div>
                    <input
                      id="diary-hours-slider"
                      type="range"
                      className="range-slider"
                      min={4.5}
                      max={9.5}
                      step={0.5}
                      value={hours}
                      onChange={(e) => setHours(Number(e.target.value))}
                    />
                  </div>

                  <div style={{ marginTop: "1.25rem" }}>
                    <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginBottom: "0.55rem" }}>
                      {c.energyLabel}
                    </div>
                    <div className="mode-pill-row" style={{ marginBottom: 0 }}>
                      {[1, 2, 3, 4, 5].map((lvl) => (
                        <button
                          key={lvl}
                          id={`diary-energy-${lvl}`}
                          type="button"
                          className={`mode-pill ${energy === lvl ? "active" : ""}`}
                          onClick={() => setEnergy(lvl)}
                        >
                          {lvl} / 5
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: "1.25rem" }}>
                    <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginBottom: "0.55rem" }}>
                      {c.habitsLabel}
                    </div>
                    <div className="mode-pill-row" style={{ marginBottom: 0 }}>
                      {HABIT_OPTIONS.map((h) => {
                        const active = selectedHabits.includes(h.id);
                        return (
                          <button
                            key={h.id}
                            id={`diary-habit-${h.id}`}
                            type="button"
                            className={`mode-pill ${active ? "sound-on" : ""}`}
                            onClick={() => toggleHabit(h.id)}
                          >
                            {h.label[locale]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
                    <button id="diary-save-btn" type="submit" className="btn-primary">
                      <CheckCircle2 size={15} />
                      <span>{c.saveDiaryBtn}</span>
                    </button>
                    {savedNotice && (
                      <span style={{ fontSize: "0.84rem", color: "var(--sage)", fontWeight: 600 }}>
                        {c.savedToast}
                      </span>
                    )}
                  </div>
                </form>

                {/* AI Pattern Summary & Diary History */}
                <div className="sleep-ai-device">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="kicker" style={{ marginBottom: 0 }}>
                      {c.patternHeading}
                    </span>
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{ fontSize: "0.76rem" }}
                      onClick={resetDiary}
                    >
                      <RotateCcw size={12} />
                      {c.resetDiaryBtn}
                    </button>
                  </div>

                  <div className="device-stats">
                    <div className="stat-box">
                      <div className="stat-box-lbl">Avg Sleep</div>
                      <div className="stat-box-val">{avgHours}h</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-box-lbl">Avg Energy</div>
                      <div className="stat-box-val" style={{ color: "var(--gold-light)" }}>
                        {avgEnergy} / 5
                      </div>
                    </div>
                  </div>

                  <div className="son-tip-box" style={{ marginTop: 0 }}>
                    <Sparkles size={16} style={{ color: "var(--gold)", flexShrink: 0, marginTop: "0.2rem" }} />
                    <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                      {locale === "th"
                        ? `จากบันทึก ${entries.length} คืนล่าสุด คืนที่คุณงดคาเฟอีนหลังบ่าย 2 มีคะแนนความสดชื่นระดับ 4–5 ถึง ${bestNightsWithNoCaf} คืน`
                        : locale === "zh"
                          ? `基于最近 ${entries.length} 晚记录，午后停饮咖啡的夜晚中有 ${bestNightsWithNoCaf} 晚晨起精力达 4–5 分。`
                          : `Across your last ${entries.length} logged nights, ${bestNightsWithNoCaf} high-energy mornings (4–5/5) followed cutting off afternoon caffeine.`}
                    </p>
                  </div>

                  <div>
                    <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                      {c.recentHeading}
                    </div>
                    <div style={{ display: "grid", gap: "0.5rem" }}>
                      {entries.slice(0, 5).map((item) => (
                        <div key={item.id} className="diary-row">
                          <div>
                            <strong style={{ fontSize: "0.9rem" }}>{item.dateLabel}</strong>
                            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginLeft: "0.65rem" }}>
                              {item.hours}h
                            </span>
                          </div>
                          <span className="wearable-status-badge">
                            Energy {item.energy}/5
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <p className="disclaimer-note" style={{ marginTop: "1.5rem" }}>
              {c.disclaimer}
            </p>
          </div>
        </section>
      </main>

      <Footer locale={locale} onOpenSponsor={openSponsor} />

      <ReserveModal
        key={`${locale}-${modalMode}-${selectedPackage ?? "default"}-${modalOpen}`}
        open={modalOpen}
        locale={locale}
        initialMode={modalMode}
        initialPackage={selectedPackage}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
