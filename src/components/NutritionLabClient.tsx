"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Coffee,
  CupSoda,
  Moon,
  RotateCcw,
  Sparkles,
  Utensils,
  Watch,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/data/translations";
import {
  SLEEP_NUTRITION_ITEMS,
  TONIGHT_MEAL_CHECKLIST,
  type FoodCategory,
} from "@/data/nutritionData";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";

type FilterCategory = "all" | FoodCategory;

// Bedtime offset in minutes from 00:00 of the same day; values >= 1440 represent after midnight (e.g. 1440 = 00:00, 1560 = 02:00)
const MIN_BEDTIME = 20 * 60 + 30; // 20:30
const MAX_BEDTIME = 26 * 60; // 02:00

function formatClock(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hrs = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

const NUT_COPY: Record<
  Locale,
  {
    backHome: string;
    kicker: string;
    titleThin: string;
    titleBold: string;
    lead: string;
    jumpClock: string;
    jumpFoods: string;
    jumpChecker: string;
    goLab: string;
    clockKicker: string;
    clockTitle: string;
    clockLead: string;
    bedtimeLabel: string;
    bedtimeHelper: string;
    foodsKicker: string;
    foodsTitle: string;
    foodsLead: string;
    filterAll: string;
    filterBoost: string;
    filterDrink: string;
    filterAvoid: string;
    badgeBoost: string;
    badgeDrink: string;
    badgeAvoid: string;
    checkerKicker: string;
    checkerTitle: string;
    checkerLead: string;
    scoreLabel: string;
    resetChecker: string;
    disclaimer: string;
  }
> = {
  th: {
    backHome: "กลับหน้าแรก",
    kicker: "PILLAR 08 · INTERACTIVE SLEEP NUTRITION LAB",
    titleThin: "โภชนาการและเวลาอาหาร ",
    titleBold: "เพื่อการหลับลึก",
    lead: "สิ่งที่คุณกินและเวลาที่คุณดื่มในแต่ละวันกำหนดคุณภาพ Deep Sleep คืนนี้โดยตรง ลองคำนวณเวลาหยุดกาแฟ-มื้อเย็นเฉพาะคุณ สำรวจอาหารที่ช่วยผ่อนคลาย และเช็กคะแนนมื้ออาหารคืนนี้ได้ทันที",
    jumpClock: "1. เครื่องคำนวณเวลากิน-ดื่ม",
    jumpFoods: "2. อาหาร & เครื่องดื่มก่อนนอน",
    jumpChecker: "3. เช็กคะแนนมื้อเย็นคืนนี้",
    goLab: "ไป SON Sleep Lab",
    clockKicker: "PERSONAL CUTOFF CLOCK · ปรับตามเวลานอนของคุณ",
    clockTitle: "ตารางเวลาคาเฟอีน มื้อเย็น และชาสมุนไพรเฉพาะคุณ",
    clockLead: "เลื่อนเลือกเวลาที่คุณตั้งใจจะเข้านอนคืนนี้ ระบบจะคำนวณจุดตัดคาเฟอีนและจังหวะมื้ออาหารที่ช่วยให้ร่างกายเข้าสู่โหมดหลับลึกได้ง่ายที่สุด",
    bedtimeLabel: "เวลานอนเป้าหมายของคุณคืนนี้",
    bedtimeHelper: "เลื่อนปรับได้ตั้งแต่ 20:30 น. ถึง 02:00 น.",
    foodsKicker: "CURATED SLEEP FOODS & RITUALS",
    foodsTitle: "อาหารช่วยหลับสบาย vs สิ่งที่ควรเว้นก่อนนอน",
    foodsLead: "คัดสรรสารอาหารสำคัญอย่าง Magnesium, Tryptophan, Apigenin และ Phyto-Melatonin พร้อมเวลาที่เหมาะสมในการรับประทาน",
    filterAll: "ทั้งหมด",
    filterBoost: "อาหารช่วยหลับลึก",
    filterDrink: "เครื่องดื่มก่อนนอน",
    filterAvoid: "ควรเลี่ยงก่อนนอน",
    badgeBoost: "ช่วยผ่อนคลาย",
    badgeDrink: "เครื่องดื่มอุ่น",
    badgeAvoid: "รบกวนการหลับลึก",
    checkerKicker: "INTERACTIVE TONIGHT CHECKER",
    checkerTitle: "เช็กคะแนนโภชนาการก่อนนอนของคุณคืนนี้",
    checkerLead: "กดเลือกพฤติกรรมการกินและดื่มที่คุณทำวันนี้ เพื่อดูความพร้อมของระบบย่อยและคำแนะนำปรับสมดุลก่อนเข้านอน",
    scoreLabel: "TONIGHT'S SLEEP NUTRITION SCORE",
    resetChecker: "ล้างรายการที่เลือก",
    disclaimer:
      "* ข้อมูลโภชนาการและสมุนไพรนี้จัดทำขึ้นเพื่อเป็นแนวทางดูแลสุขภาวะและพฤติกรรมการนอนเบื้องต้น ภายใต้แนวคิด SON WELLNESS ไม่ใช่คำแนะนำทางการแพทย์หรือการรักษาโรคนอนไม่หลับ ผู้ที่มีโรคประจำตัวควรปรึกษาแพทย์หรือเภสัชกร",
  },
  en: {
    backHome: "Back to Home",
    kicker: "PILLAR 08 · INTERACTIVE SLEEP NUTRITION LAB",
    titleThin: "Sleep Nutrition & ",
    titleBold: "Evening Timing Lab",
    lead: "What you eat—and precisely when you sip caffeine or finish dinner—directly shapes tonight’s Deep Sleep and REM recovery. Calculate your personal cutoff clock, explore calming foods, and score tonight’s meals.",
    jumpClock: "1. Cutoff Clock Calculator",
    jumpFoods: "2. Sleep Food Explorer",
    jumpChecker: "3. Tonight’s Meal Score",
    goLab: "Open SON Sleep Lab",
    clockKicker: "PERSONAL CUTOFF CLOCK · TAILORED TO YOUR BEDTIME",
    clockTitle: "Your Personal Caffeine, Dinner & Tea Cutoff Timeline",
    clockLead: "Slide to your target lights-out time below to instantly calculate your ideal caffeine cutoff, dinner window, and herbal tea cue.",
    bedtimeLabel: "Target Bedtime Tonight",
    bedtimeHelper: "Adjustable from 20:30 to 02:00",
    foodsKicker: "CURATED SLEEP FOODS & RITUALS",
    foodsTitle: "Restorative Sleep Foods vs. Evening Disruptors",
    foodsLead: "Explore key compounds—Magnesium, Tryptophan, Apigenin, and Phyto-Melatonin—alongside practical timing windows.",
    filterAll: "All Items",
    filterBoost: "Sleep-Boosting Foods",
    filterDrink: "Evening Drinks",
    filterAvoid: "Limit Before Bed",
    badgeBoost: "Sleep Support",
    badgeDrink: "Calming Drink",
    badgeAvoid: "Sleep Disruptor",
    checkerKicker: "INTERACTIVE TONIGHT CHECKER",
    checkerTitle: "Score Tonight’s Sleep Nutrition Readiness",
    checkerLead: "Toggle what matches your day so far to see how digestion, caffeine, and nutrients may influence tonight’s rest.",
    scoreLabel: "TONIGHT'S SLEEP NUTRITION SCORE",
    resetChecker: "Reset Selections",
    disclaimer:
      "* Nutritional and herbal guidance is provided for general wellness education under SON WELLNESS and does not diagnose, treat, or cure insomnia. Consult a physician or pharmacist for medical conditions.",
  },
  zh: {
    backHome: "返回首页",
    kicker: "第八大体系 · 互动睡眠营养实验室",
    titleThin: "助眠营养与",
    titleBold: "晚间饮食节律指南",
    lead: "白天的每一口食物与饮品时间，都在悄悄决定今晚的深睡比例。立即测算您的专属咖啡因与晚餐截止时间、探索助眠食材，并评估今晚饮食评分。",
    jumpClock: "1. 饮食截止时间计算器",
    jumpFoods: "2. 助眠食材库",
    jumpChecker: "3. 今晚饮食评分",
    goLab: "前往睡眠实验室",
    clockKicker: "个性化节律时钟 · 随就寝时间动态计算",
    clockTitle: "您的专属咖啡因、晚餐与花草茶时间表",
    clockLead: "拖动下方滑块设定今晚计划入睡时间，系统将自动推演最利于深度睡眠的饮食节点。",
    bedtimeLabel: "今晚目标入睡时间",
    bedtimeHelper: "可调节范围：20:30 至次日 02:00",
    foodsKicker: "精选助眠食材与晚安饮品",
    foodsTitle: "深睡友好食材 vs 睡前应避开项",
    foodsLead: "精选镁元素、色氨酸、芹菜素与植物褪黑素来源，并标明最佳食用时机。",
    filterAll: "全部",
    filterBoost: "助眠食材",
    filterDrink: "晚安饮品",
    filterAvoid: "睡前慎用",
    badgeBoost: "助眠支持",
    badgeDrink: "温润晚安饮",
    badgeAvoid: "干扰深睡",
    checkerKicker: "今晚饮食互动自查",
    checkerTitle: "测算您今晚的睡眠营养就绪度",
    checkerLead: "勾选您今天符合的饮食习惯，立即获取今晚消化负担评估与贴心调整建议。",
    scoreLabel: "今晚睡眠营养就绪评分",
    resetChecker: "清空勾选",
    disclaimer:
      "* 以上营养与花草茶建议仅作日常健康与睡眠习惯参考，不构成医疗诊断或失眠治疗方案。如有基础疾病请咨询医师或药师。",
  },
};

export default function NutritionLabClient() {
  const { locale } = useLocale();
  const c = NUT_COPY[locale];

  const [bedtimeMins, setBedtimeMins] = useState(23 * 60); // 23:00
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [checkedMeals, setCheckedMeals] = useState<string[]>([
    "no-late-caffeine",
    "early-dinner",
  ]);

  // Reserve modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const openReserve = (packageName?: string) => {
    setModalMode("member");
    setSelectedPackage(packageName);
    setModalOpen(true);
  };

  const openSponsor = () => {
    setModalMode("sponsor");
    setSelectedPackage(undefined);
    setModalOpen(true);
  };

  const timelineSteps = [
    {
      offset: -480,
      title: {
        th: "จุดตัดคาเฟอีนสุดท้าย (Caffeine Cutoff)",
        en: "Final Caffeine Cutoff (-8 hrs)",
        zh: "停止摄入咖啡因（睡前 8 小时）",
      }[locale],
      note: {
        th: "หยุดกาแฟ ชาเขียว มัทฉะ และชานม เพื่อให้ร่างกายขับคาเฟอีนก่อนเข้าสู่ช่วงหลับลึก",
        en: "Finish coffee, matcha, and caffeinated tea so residual caffeine clears before Deep Sleep.",
        zh: "停饮咖啡、抹茶与含因茶饮，避免残留咖啡因削减深度睡眠。",
      }[locale],
      accent: true,
    },
    {
      offset: -180,
      title: {
        th: "จบมื้อเย็นหลัก (Main Dinner Finish)",
        en: "Finish Main Dinner (-3 hrs)",
        zh: "结束主晚餐（睡前 3 小时）",
      }[locale],
      note: {
        th: "เน้นโปรตีนย่อยง่ายอย่างปลาและผัก เลี่ยงของทอดมันหรือรสจัดเพื่อลดกรดไหลย้อน",
        en: "Balanced light protein and complex carbs; allows core temperature to settle before bed.",
        zh: "选择鱼类等易消化蛋白，避免辛辣油腻导致夜间消化负担与核心体温升高。",
      }[locale],
    },
    {
      offset: -90,
      title: {
        th: "ของว่างเบา ๆ (กรณีหิวดึก)",
        en: "Optional Light Sleep Snack (-90 min)",
        zh: "轻食助眠加餐（若微饿 · 睡前 90 分钟）",
      }[locale],
      note: {
        th: "กีวี 1–2 ผล อัลมอนด์เล็กน้อย หรือกล้วยหอม ช่วยเติม Tryptophan และ Magnesium",
        en: "Fresh kiwi, a small handful of almonds, or warm oats if mildly hungry.",
        zh: "1–2 颗猕猴桃、一小把杏仁或少量温燕麦，温和补充镁与色氨酸。",
      }[locale],
    },
    {
      offset: -60,
      title: {
        th: "จิบชาสมุนไพรอุ่นปลอดคาเฟอีน",
        en: "Warm Herbal Tea Ritual (-60 min)",
        zh: "温热无咖啡因花草茶仪式（睡前 60 分钟）",
      }[locale],
      note: {
        th: "ชาคาโมมายล์อุ่นหรือน้ำเชอร์รี่ทาร์ตไม่หวาน สร้างสัญญาณผ่อนคลายก่อนนอน",
        en: "Warm chamomile tea or unsweetened tart cherry as your gentle evening anchor.",
        zh: "一杯温热洋甘菊茶，为身心释放柔和的睡前安定信号。",
      }[locale],
      accent: true,
    },
    {
      offset: -45,
      title: {
        th: "งดน้ำปริมาณมาก + หรี่ไฟ Digital Detox",
        en: "Taper Fluids & Dim Lights (-45 min)",
        zh: "减少大量饮水 + 调暗灯光（睡前 45 分钟）",
      }[locale],
      note: {
        th: "จิบน้ำแต่น้อยเพื่อไม่ให้ตื่นเข้าห้องน้ำกลางดึก และเตรียมตัวสู่เวลานอน",
        en: "Sip sparingly to avoid midnight awakenings and let natural melatonin rise.",
        zh: "避免睡前大量饮水引起起夜，让褪黑素在暖暗环境中自然分泌。",
      }[locale],
    },
  ];

  const filteredItems =
    filter === "all"
      ? SLEEP_NUTRITION_ITEMS
      : SLEEP_NUTRITION_ITEMS.filter((item) => item.category === filter);

  const toggleMealItem = (id: string) => {
    setCheckedMeals((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Base 36 + deltas clamped between 10 and 100
  const rawScore = checkedMeals.reduce((acc, id) => {
    const found = TONIGHT_MEAL_CHECKLIST.find((m) => m.id === id);
    return acc + (found ? found.delta : 0);
  }, 36);
  const mealScore = Math.max(10, Math.min(100, rawScore));

  const mealAdvice = () => {
    if (mealScore >= 80) {
      return {
        th: "ยอดเยี่ยมมาก! ระบบย่อยและนาฬิกาชีวิตคืนนี้พร้อมสุด ๆ ลองปิดท้ายด้วยหายใจ 4-7-8 สัก 3 รอบก่อนหลับตา",
        en: "Outstanding evening rhythm! Your digestion and circadian cues are aligned—finish with 3 gentle 4-7-8 breath cycles.",
        zh: "非常理想！今晚的消化状态与睡眠节律高度契合，睡前配合 3 组 4-7-8 呼吸即可安然入梦。",
      }[locale];
    }
    if (mealScore >= 55) {
      return {
        th: "ถือว่าค่อนข้างดี หากยังพอมีเวลา ลองจิบชาคาโมมายล์อุ่น 1 แก้ว และเว้นของหวานเพิ่มก่อนเข้านอน",
        en: "Solid baseline. If you have an hour before bed, add warm chamomile tea and avoid extra late snacks.",
        zh: "整体表现不错，如距离入睡还有时间，可加一杯温热洋甘菊茶并避免继续进食甜点。",
      }[locale];
    }
    return {
      th: "คืนนี้ระบบย่อยหรือคาเฟอีน/แอลกอฮอล์อาจรบกวนช่วง Deep Sleep แนะนำดื่มน้ำเปล่าจิบเบา ๆ เดินยืดเหยียด 5 นาที และเลื่อนเวลาหลับตาออกเล็กน้อยให้ย่อยสบายขึ้น",
      en: "Late sugar, heavy food, or alcohol may fragment tonight’s REM & Deep Sleep. Sip plain water lightly, do 5 minutes of gentle stretching, and give digestion extra time.",
      zh: "今晚可能存在晚间饮食负担或酒精干扰深睡，建议小口温水、轻柔拉伸 5 分钟，给胃部多一点消化缓冲时间。",
    }[locale];
  };

  const scoreColor =
    mealScore >= 80
      ? "var(--sage)"
      : mealScore >= 55
        ? "var(--gold-light)"
        : "#dfa28b";

  return (
    <>
      <Navbar onOpenReserve={openReserve} />

      <main>
        {/* Hero Banner featuring Son Yuke Tea Ritual */}
        <section className="subpage-hero">
          <div className="container subpage-hero-grid">
            <div>
              <Link href="/" className="subpage-back-link">
                <ArrowLeft size={15} />
                <span>{c.backHome}</span>
              </Link>
              <div>
                <span className="kicker">{c.kicker}</span>
              </div>
              <h1 className="section-title" style={{ fontSize: "clamp(2rem, 4.4vw, 3.35rem)" }}>
                <span className="w-thin">{c.titleThin}</span>
                <strong>{c.titleBold}</strong>
              </h1>
              <p className="section-lead">{c.lead}</p>

              <div className="mode-pill-row" style={{ marginTop: "1.6rem", marginBottom: 0 }}>
                <a href="#cutoff-clock" className="mode-pill active">
                  <Clock size={14} />
                  {c.jumpClock}
                </a>
                <a href="#sleep-foods" className="mode-pill">
                  <Utensils size={14} />
                  {c.jumpFoods}
                </a>
                <a href="#meal-checker" className="mode-pill">
                  <Sparkles size={14} />
                  {c.jumpChecker}
                </a>
                <Link href="/sleep-lab" className="mode-pill">
                  <Watch size={14} />
                  {c.goLab}
                </Link>
              </div>
            </div>

            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-tea-ritual.webp"
                alt="Son Yuke enjoying a warm cup of chamomile tea beside amber sleep oil"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Bedtime & Caffeine Cutoff Clock */}
        <section id="cutoff-clock" className="section" aria-labelledby="clock-heading">
          <div className="container">
            <span className="kicker">{c.clockKicker}</span>
            <h2 id="clock-heading" className="section-title">
              {c.clockTitle}
            </h2>
            <p className="section-lead">{c.clockLead}</p>

            <div className="nutrition-clock-grid">
              <div className="ai-panel">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--gold)", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                  <Moon size={15} />
                  <span>{c.bedtimeLabel}</span>
                </div>

                <div className="bedtime-display" id="nutrition-bedtime-value">
                  {formatClock(bedtimeMins)}
                </div>

                <input
                  id="nutrition-bedtime-slider"
                  type="range"
                  className="range-slider"
                  min={MIN_BEDTIME}
                  max={MAX_BEDTIME}
                  step={30}
                  value={bedtimeMins}
                  aria-label={c.bedtimeLabel}
                  onChange={(e) => setBedtimeMins(Number(e.target.value))}
                />

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "var(--text-muted)", marginTop: "0.4rem" }}>
                  <span>20:30</span>
                  <span>23:00</span>
                  <span>02:00</span>
                </div>

                <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: "0.85rem" }}>
                  {c.bedtimeHelper}
                </p>

                <div className="mode-pill-row" style={{ marginTop: "1rem", marginBottom: 0 }}>
                  {[
                    { label: "22:00", mins: 22 * 60 },
                    { label: "23:00", mins: 23 * 60 },
                    { label: "00:00", mins: 24 * 60 },
                    { label: "01:00", mins: 25 * 60 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      id={`bedtime-preset-${preset.label.replace(":", "")}`}
                      type="button"
                      className={`mode-pill ${bedtimeMins === preset.mins ? "active" : ""}`}
                      onClick={() => setBedtimeMins(preset.mins)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cutoff-timeline">
                {timelineSteps.map((step) => (
                  <div
                    key={step.offset}
                    className={`cutoff-row ${step.accent ? "accent" : ""}`}
                  >
                    <div className="cutoff-time">
                      {formatClock(bedtimeMins + step.offset)}
                    </div>
                    <div>
                      <div style={{ fontSize: "0.96rem", fontWeight: 600, color: "var(--text-primary)" }}>
                        {step.title}
                      </div>
                      <div style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginTop: "0.2rem", lineHeight: 1.6 }}>
                        {step.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Filterable Sleep Foods & Drinks Explorer */}
        <section id="sleep-foods" className="section section-surface" aria-labelledby="foods-heading">
          <div className="container">
            <span className="kicker">{c.foodsKicker}</span>
            <h2 id="foods-heading" className="section-title">
              {c.foodsTitle}
            </h2>
            <p className="section-lead">{c.foodsLead}</p>

            <div className="mode-pill-row" style={{ marginTop: "1.65rem" }} role="tablist">
              {(
                [
                  { id: "all", label: `${c.filterAll} (${SLEEP_NUTRITION_ITEMS.length})`, icon: null },
                  { id: "boost", label: c.filterBoost, icon: <Utensils size={14} /> },
                  { id: "drink", label: c.filterDrink, icon: <CupSoda size={14} /> },
                  { id: "avoid", label: c.filterAvoid, icon: <Coffee size={14} /> },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  id={`food-filter-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`mode-pill ${filter === tab.id ? "active" : ""}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="food-grid">
              {filteredItems.map((item) => {
                const badgeText =
                  item.category === "boost"
                    ? c.badgeBoost
                    : item.category === "drink"
                      ? c.badgeDrink
                      : c.badgeAvoid;

                return (
                  <article
                    key={item.id}
                    className={`food-card ${item.category === "avoid" ? "avoid" : ""}`}
                  >
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                        <span className={`food-badge ${item.category}`}>{badgeText}</span>
                        <span style={{ fontSize: "0.76rem", color: "var(--gold)", fontWeight: 500 }}>
                          {item.timing[locale]}
                        </span>
                      </div>

                      <h3 style={{ fontSize: "1.12rem", fontWeight: 600, color: "var(--text-primary)", marginTop: "0.75rem" }}>
                        {item.name[locale]}
                      </h3>
                      <div style={{ fontSize: "0.8rem", color: "var(--gold-light)", marginTop: "0.2rem", fontWeight: 500 }}>
                        {item.compound[locale]}
                      </div>
                      <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginTop: "0.55rem", lineHeight: 1.72 }}>
                        {item.benefit[locale]}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Tonight's Interactive Sleep Meal Score Builder */}
        <section id="meal-checker" className="section" aria-labelledby="checker-heading">
          <div className="container">
            <span className="kicker">{c.checkerKicker}</span>
            <h2 id="checker-heading" className="section-title">
              {c.checkerTitle}
            </h2>
            <p className="section-lead">{c.checkerLead}</p>

            <div className="meal-check-grid">
              <div style={{ display: "grid", gap: "0.65rem" }}>
                {TONIGHT_MEAL_CHECKLIST.map((item) => {
                  const selected = checkedMeals.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      id={`meal-check-${item.id}`}
                      type="button"
                      className={`meal-check-btn ${
                        selected
                          ? item.positive
                            ? "selected-pos"
                            : "selected-neg"
                          : ""
                      }`}
                      onClick={() => toggleMealItem(item.id)}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        {item.positive ? (
                          <CheckCircle2
                            size={18}
                            style={{
                              color: selected ? "var(--sage)" : "var(--text-muted)",
                              flexShrink: 0,
                            }}
                          />
                        ) : (
                          <AlertTriangle
                            size={18}
                            style={{
                              color: selected ? "#dfa28b" : "var(--text-muted)",
                              flexShrink: 0,
                            }}
                          />
                        )}
                        <span>{item.label[locale]}</span>
                      </div>
                      <strong
                        style={{
                          fontSize: "0.82rem",
                          color: item.positive ? "var(--sage)" : "#dfa28b",
                          flexShrink: 0,
                        }}
                      >
                        {item.delta > 0 ? `+${item.delta}` : item.delta}
                      </strong>
                    </button>
                  );
                })}
              </div>

              <div className="sleep-ai-device">
                <div style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.18em", color: "var(--gold)", textTransform: "uppercase" }}>
                  {c.scoreLabel}
                </div>

                <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
                  <span
                    id="tonight-nutrition-score"
                    style={{ fontSize: "3.4rem", fontWeight: 700, lineHeight: 1, color: scoreColor }}
                  >
                    {mealScore}
                  </span>
                  <span style={{ fontSize: "1.1rem", color: "var(--text-muted)" }}>/ 100</span>
                </div>

                <div className="plan-progress-track" style={{ marginTop: 0 }}>
                  <div
                    className="plan-progress-fill"
                    style={{ width: `${mealScore}%`, background: scoreColor }}
                  />
                </div>

                <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.78 }}>
                  {mealAdvice()}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  <Link href="/sleep-lab" className="btn-primary">
                    <Watch size={15} />
                    {c.goLab}
                    <ArrowRight size={15} />
                  </Link>
                  <button
                    id="meal-checker-reset"
                    type="button"
                    className="btn-secondary"
                    onClick={() => setCheckedMeals([])}
                  >
                    <RotateCcw size={15} />
                    {c.resetChecker}
                  </button>
                </div>

                <p className="disclaimer-note" style={{ marginTop: 0 }}>
                  {c.disclaimer}
                </p>
              </div>
            </div>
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
