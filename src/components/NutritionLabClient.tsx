"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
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
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";

type NutTab = "clock" | "foods" | "checker";
type FilterCategory = "all" | FoodCategory;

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
    kicker: string;
    titleThin: string;
    titleBold: string;
    lead: string;
    tabClock: string;
    tabFoods: string;
    tabChecker: string;
    bedtimeLabel: string;
    bedtimeHelper: string;
    filterAll: string;
    filterBoost: string;
    filterDrink: string;
    filterAvoid: string;
    badgeBoost: string;
    badgeDrink: string;
    badgeAvoid: string;
    scoreLabel: string;
    resetChecker: string;
    goLab: string;
    goDevices: string;
    disclaimer: string;
  }
> = {
  th: {
    kicker: "PILLAR 08 · SLEEP NUTRITION LAB",
    titleThin: "โภชนาการและเวลาอาหาร ",
    titleBold: "เพื่อการหลับลึก",
    lead: "คำนวณเวลาหยุดคาเฟอีน–มื้อเย็นเฉพาะคุณ เลือกอาหารช่วยผ่อนคลาย และเช็กคะแนนมื้ออาหารคืนนี้ได้ทันที",
    tabFoods: "1. คู่มืออาหาร & เครื่องดื่ม (10)",
    tabClock: "2. คำนวณเวลากิน–ดื่ม",
    tabChecker: "3. เช็กคะแนนมื้อคืนนี้",
    bedtimeLabel: "เวลานอนเป้าหมายคืนนี้",
    bedtimeHelper: "เลื่อนเลือกได้ตั้งแต่ 20:30 น. ถึง 02:00 น.",
    filterAll: "ทั้งหมด",
    filterBoost: "อาหารช่วยหลับ",
    filterDrink: "เครื่องดื่มอุ่น",
    filterAvoid: "ควรเลี่ยงก่อนนอน",
    badgeBoost: "ช่วยผ่อนคลาย",
    badgeDrink: "เครื่องดื่มอุ่น",
    badgeAvoid: "รบกวนการหลับลึก",
    scoreLabel: "TONIGHT'S NUTRITION SCORE",
    resetChecker: "ล้างรายการ",
    goLab: "ฝึกหายใจใน Sleep Lab",
    goDevices: "ดูข้อมูลจาก Smartwatch",
    disclaimer:
      "* ข้อมูลโภชนาการและสมุนไพรนี้จัดทำขึ้นเพื่อดูแลสุขภาวะและพฤติกรรมการนอนเบื้องต้น ไม่ใช่การรักษาโรคทางการแพทย์",
  },
  en: {
    kicker: "PILLAR 08 · SLEEP NUTRITION LAB",
    titleThin: "Sleep Nutrition & ",
    titleBold: "Evening Timing Lab",
    lead: "Calculate your caffeine & dinner cutoff clock, browse sleep-supporting foods, and score tonight’s meals.",
    tabFoods: "1. Sleep Foods & Drinks (10)",
    tabClock: "2. Cutoff Clock",
    tabChecker: "3. Tonight’s Score",
    bedtimeLabel: "Target Bedtime Tonight",
    bedtimeHelper: "Adjustable from 20:30 to 02:00",
    filterAll: "All",
    filterBoost: "Sleep Foods",
    filterDrink: "Evening Drinks",
    filterAvoid: "Limit Before Bed",
    badgeBoost: "Sleep Support",
    badgeDrink: "Calming Drink",
    badgeAvoid: "Sleep Disruptor",
    scoreLabel: "TONIGHT'S NUTRITION SCORE",
    resetChecker: "Reset",
    goLab: "Open SON Sleep Lab",
    goDevices: "View Health Devices",
    disclaimer:
      "* General wellness nutrition guidance under SON WELLNESS; not medical treatment for insomnia.",
  },
  zh: {
    kicker: "第八大体系 · 睡眠营养实验室",
    titleThin: "助眠营养与 ",
    titleBold: "晚间饮食节律",
    lead: "测算您的咖啡因与晚餐截止时间、探索助眠食材，并实时评估今晚饮食得分。",
    tabFoods: "1. 助眠食材与饮品 (10)",
    tabClock: "2. 截止时间计算器",
    tabChecker: "3. 今晚饮食评分",
    bedtimeLabel: "今晚目标入睡时间",
    bedtimeHelper: "调节范围：20:30 至 02:00",
    filterAll: "全部",
    filterBoost: "助眠食材",
    filterDrink: "晚安饮品",
    filterAvoid: "睡前慎用",
    badgeBoost: "助眠支持",
    badgeDrink: "温润晚安饮",
    badgeAvoid: "干扰深睡",
    scoreLabel: "今晚睡眠营养评分",
    resetChecker: "清空",
    goLab: "前往睡眠实验室",
    goDevices: "查看健康设备",
    disclaimer: "* 以上营养建议仅供日常健康参考，不构成失眠医疗方案。",
  },
};

export default function NutritionLabClient() {
  const { locale } = useLocale();
  const c = NUT_COPY[locale];

  const [activeTab, setActiveTab] = useState<NutTab>("foods");
  const [bedtimeMins, setBedtimeMins] = useState(23 * 60);
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [checkedMeals, setCheckedMeals] = useState<string[]>([
    "no-late-caffeine",
    "early-dinner",
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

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

  const timelineSteps = [
    {
      offset: -480,
      title: {
        th: "หยุดคาเฟอีนสุดท้าย (-8 ชม.)",
        en: "Caffeine Cutoff (-8 hrs)",
        zh: "停止摄入咖啡因 (-8 小时)",
      }[locale],
      note: {
        th: "งดกาแฟ ชาเขียว มัทฉะ และชานม เพื่อไม่ให้คาเฟอีนลด Deep Sleep",
        en: "Stop coffee, matcha & caffeinated tea to protect Deep Sleep.",
        zh: "停饮咖啡与含因茶饮，保护夜间深度睡眠。",
      }[locale],
      accent: true,
    },
    {
      offset: -180,
      title: {
        th: "จบมื้อเย็นหลัก (-3 ชม.)",
        en: "Finish Main Dinner (-3 hrs)",
        zh: "结束主晚餐 (-3 小时)",
      }[locale],
      note: {
        th: "เลือกโปรตีนย่อยง่าย เลี่ยงของทอดมันและรสจัด",
        en: "Balanced light protein; avoid heavy or spicy foods.",
        zh: "选择易消化蛋白，避开油腻辛辣食物。",
      }[locale],
    },
    {
      offset: -90,
      title: {
        th: "ของว่างเบา ๆ หากหิวดึก (-90 นาที)",
        en: "Light Sleep Snack (-90 min)",
        zh: "轻食加餐 (-90 分钟)",
      }[locale],
      note: {
        th: "กีวี 1–2 ผล อัลมอนด์เล็กน้อย หรือข้าวโอ๊ตอุ่น",
        en: "Kiwi, small handful of almonds, or warm oats.",
        zh: "猕猴桃、少量杏仁或温热燕麦。",
      }[locale],
    },
    {
      offset: -60,
      title: {
        th: "จิบชาสมุนไพรอุ่น (-60 นาที)",
        en: "Warm Herbal Tea (-60 min)",
        zh: "温热花草茶 (-60 分钟)",
      }[locale],
      note: {
        th: "ชาคาโมมายล์อุ่นปลอดคาเฟอีน ส่งสัญญาณผ่อนคลาย",
        en: "Warm caffeine-free chamomile tea anchor.",
        zh: "一杯无因洋甘菊热茶安抚思绪。",
      }[locale],
      accent: true,
    },
    {
      offset: -45,
      title: {
        th: "ลดน้ำ + หรี่ไฟ Digital Detox (-45 นาที)",
        en: "Taper Fluids & Dim Lights (-45 min)",
        zh: "减少饮水 + 调暗灯光 (-45 分钟)",
      }[locale],
      note: {
        th: "จิบน้ำแต่น้อยเพื่อไม่ตื่นกลางดึก และวางมือถือพักสายตา",
        en: "Avoid midnight awakenings and let natural melatonin rise.",
        zh: "减少起夜概率，让褪黑素自然分泌。",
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

  const rawScore = checkedMeals.reduce((acc, id) => {
    const found = TONIGHT_MEAL_CHECKLIST.find((m) => m.id === id);
    return acc + (found ? found.delta : 0);
  }, 36);
  const mealScore = Math.max(10, Math.min(100, rawScore));

  const scoreColor =
    mealScore >= 80
      ? "var(--sage)"
      : mealScore >= 55
        ? "var(--gold-light)"
        : "#dfa28b";

  const mealAdvice = () => {
    if (mealScore >= 80) {
      return {
        th: "ยอดเยี่ยมมาก! ระบบย่อยและนาฬิกาชีวิตคืนนี้พร้อมสุด ๆ ปิดท้ายด้วยหายใจ 4-7-8 สัก 3 รอบก่อนหลับตา",
        en: "Outstanding rhythm—digestion and circadian cues are aligned. Finish with 3 cycles of 4-7-8 breathing.",
        zh: "非常理想！今晚消化与睡眠节律高度契合，睡前配合 3 组呼吸即可安睡。",
      }[locale];
    }
    if (mealScore >= 55) {
      return {
        th: "เกณฑ์ดี ลองจิบชาคาโมมายล์อุ่น 1 แก้ว และเว้นของหวานเพิ่มก่อนเข้านอน",
        en: "Solid baseline—add warm chamomile tea and avoid extra late sugar.",
        zh: "整体不错，可加一杯温热洋甘菊茶并避免睡前甜食。",
      }[locale];
    }
    return {
      th: "คืนนี้ระบบย่อยหรือคาเฟอีน/แอลกอฮอล์อาจรบกวน Deep Sleep แนะนำจิบน้ำเปล่าเบา ๆ และยืดเหยียด 5 นาทีก่อนนอน",
      en: "Late sugar, heavy food, or alcohol may disrupt REM/Deep Sleep—sip plain water lightly and stretch 5 minutes.",
      zh: "今晚可能存在晚间饮食负担，建议小口温水并轻柔拉伸 5 分钟。",
    }[locale];
  };

  return (
    <>
      <Navbar onOpenReserve={openReserve} />
      <PageNavBar
        currentLabel={{
          th: "โภชนาการเพื่อการนอน",
          en: "Sleep Nutrition",
          zh: "睡眠营养",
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
            </div>

            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-tea-ritual.webp"
                alt="Son Yuke enjoying warm chamomile tea"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
          </div>
        </section>

        {/* Clean 3-Tab Interactive Workspace */}
        <section className="section">
          <div className="container">
            <div className="mode-pill-row" role="tablist" style={{ marginBottom: "1.75rem" }}>
              <button
                id="nut-tab-foods"
                type="button"
                role="tab"
                aria-selected={activeTab === "foods"}
                className={`mode-pill ${activeTab === "foods" ? "active" : ""}`}
                onClick={() => setActiveTab("foods")}
              >
                <Utensils size={14} />
                {c.tabFoods}
              </button>
              <button
                id="nut-tab-clock"
                type="button"
                role="tab"
                aria-selected={activeTab === "clock"}
                className={`mode-pill ${activeTab === "clock" ? "active" : ""}`}
                onClick={() => setActiveTab("clock")}
              >
                <Clock size={14} />
                {c.tabClock}
              </button>
              <button
                id="nut-tab-checker"
                type="button"
                role="tab"
                aria-selected={activeTab === "checker"}
                className={`mode-pill ${activeTab === "checker" ? "active" : ""}`}
                onClick={() => setActiveTab("checker")}
              >
                <Sparkles size={14} />
                {c.tabChecker} ({mealScore})
              </button>
            </div>

            {activeTab === "clock" && (
              <div className="nutrition-clock-grid" style={{ marginTop: 0 }}>
                <div className="ai-panel">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--gold)", fontSize: "0.76rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}>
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

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
                    <span>20:30</span>
                    <span>23:00</span>
                    <span>02:00</span>
                  </div>

                  <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: "0.75rem" }}>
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
                        <div style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginTop: "0.18rem", lineHeight: 1.55 }}>
                          {step.note}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "foods" && (
              <div>
                <div className="mode-pill-row" role="tablist">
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
                        id={`food-card-${item.id}`}
                        className={`food-card ${item.category === "avoid" ? "avoid" : ""}`}
                      >
                        <div className="food-card-photo">
                          <Image
                            src={item.image}
                            alt={item.name[locale]}
                            fill
                            loading="eager"
                            sizes="(max-width: 820px) 100vw, (max-width: 1024px) 50vw, 390px"
                          />
                          <span className={`food-badge ${item.category} food-card-overlay-badge`}>
                            {badgeText}
                          </span>
                          <span className="food-card-timing-pill">
                            {item.timing[locale]}
                          </span>
                        </div>

                        <div className="food-card-body">
                          <h3 style={{ fontSize: "1.06rem", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.3 }}>
                            {item.name[locale]}
                          </h3>
                          <div style={{ fontSize: "0.78rem", color: "var(--gold-light)", marginTop: "0.22rem", fontWeight: 500 }}>
                            {item.compound[locale]}
                          </div>
                          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.48rem", lineHeight: 1.62 }}>
                            {item.benefit[locale]}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "checker" && (
              <div className="meal-check-grid" style={{ marginTop: 0 }}>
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
                      style={{ fontSize: "3.25rem", fontWeight: 700, lineHeight: 1, color: scoreColor }}
                    >
                      {mealScore}
                    </span>
                    <span style={{ fontSize: "1.05rem", color: "var(--text-muted)" }}>/ 100</span>
                  </div>

                  <div className="plan-progress-track" style={{ marginTop: 0 }}>
                    <div
                      className="plan-progress-fill"
                      style={{ width: `${mealScore}%`, background: scoreColor }}
                    />
                  </div>

                  <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.72 }}>
                    {mealAdvice()}
                  </p>

                  <button
                    id="meal-checker-reset"
                    type="button"
                    className="btn-secondary"
                    style={{ width: "fit-content" }}
                    onClick={() => setCheckedMeals([])}
                  >
                    <RotateCcw size={15} />
                    {c.resetChecker}
                  </button>
                </div>
              </div>
            )}

            <div className="hub-bottom-links" style={{ marginTop: "2.25rem" }}>
              <Link href="/sleep-lab" className="btn-primary">
                {c.goLab}
                <ArrowRight size={15} />
              </Link>
              <Link href="/devices" className="btn-secondary">
                <Watch size={15} />
                {c.goDevices}
              </Link>
            </div>

            <p className="disclaimer-note" style={{ marginTop: "1.25rem" }}>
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
