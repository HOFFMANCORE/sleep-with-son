"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Play,
  RotateCcw,
  Square,
  Utensils,
  Volume2,
  VolumeX,
  Watch,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { COPY, type Locale } from "@/data/translations";
import {
  QUIZ_QUESTIONS,
  SEVEN_DAY_PLAN,
  getWearableById,
} from "@/data/wearables";
import {
  useSevenDayPlanStorage,
  useWearableStorage,
} from "@/hooks/useSleepStorage";
import Navbar from "./Navbar";
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";

type LabTab = "breath" | "quiz" | "plan";
type BreathMode = "478" | "box";
type BreathPhase = "idle" | "inhale" | "hold" | "exhale" | "rest";

const LAB_COPY: Record<
  Locale,
  {
    kicker: string;
    titleThin: string;
    titleBold: string;
    lead: string;
    tabBreath: string;
    tabQuiz: string;
    tabPlan: string;
    deviceBarConnected: string;
    deviceBarEmpty: string;
    deviceInspect: string;
    deviceConnect: string;
    breathTitle: string;
    mode478: string;
    modeBox: string;
    chimeOn: string;
    chimeOff: string;
    restPhase: string;
    quizHeading: string;
    planTitle: string;
    planLead: string;
    planProgress: string;
    planReset: string;
    goNutrition: string;
  }
> = {
  th: {
    kicker: "INTERACTIVE SANCTUARY · SON SLEEP LAB",
    titleThin: "ห้องปฏิบัติการ ",
    titleBold: "ฝึกการนอนกับพี่สน",
    lead: "ฝึกหายใจพร้อมเสียงขันทิเบต ประเมินความพร้อมการนอน และติ๊กติดตามแผน 7 วันได้จริง",
    tabBreath: "1. ฝึกหายใจ & ขันทิเบต",
    tabQuiz: "2. ประเมินการนอน 1 นาที",
    tabPlan: "3. แผนฟื้นฟู 7 วัน",
    deviceBarConnected: "อุปกรณ์ที่ซิงก์อยู่",
    deviceBarEmpty: "ยังไม่ได้เชื่อมต่อ Smartwatch / EEG",
    deviceInspect: "เปิดข้อมูลสุขภาพอุปกรณ์นี้",
    deviceConnect: "ไปหน้าเลือกอุปกรณ์",
    breathTitle: "ฝึกหายใจคลายระบบประสาทก่อนนอน",
    mode478: "4-7-8 หลับลึก",
    modeBox: "4-4-4-4 สงบนิ่ง",
    chimeOn: "เสียงขันทิเบต: เปิด",
    chimeOff: "เสียงขันทิเบต: ปิด",
    restPhase: "พักนิ่งเบา ๆ",
    quizHeading: "แบบประเมินความพร้อมการนอน 1 นาที",
    planTitle: "เช็กลิสต์แผนฟื้นฟูการนอน 7 วัน",
    planLead: "แตะติ๊กคืนที่คุณทำสำเร็จ ระบบบันทึกให้อัตโนมัติบนอุปกรณ์นี้",
    planProgress: "ความคืบหน้า",
    planReset: "รีเซ็ต",
    goNutrition: "ไปหน้าโภชนาการการนอน",
  },
  en: {
    kicker: "INTERACTIVE SANCTUARY · SON SLEEP LAB",
    titleThin: "Interactive ",
    titleBold: "SON Sleep Lab",
    lead: "Practice guided breathing with Tibetan chimes, check your sleep readiness, and track a 7-day plan.",
    tabBreath: "1. Breathing Studio",
    tabQuiz: "2. 1-Min Sleep Quiz",
    tabPlan: "3. 7-Day Blueprint",
    deviceBarConnected: "Synced Wearable",
    deviceBarEmpty: "No Smartwatch or EEG paired yet",
    deviceInspect: "Inspect Device Telemetry",
    deviceConnect: "Open Devices Hub",
    breathTitle: "Guided Evening Breathing Studio",
    mode478: "4-7-8 Deep Sleep",
    modeBox: "4-4-4-4 Box Calm",
    chimeOn: "Tibetan Chime: ON",
    chimeOff: "Tibetan Chime: OFF",
    restPhase: "Soft Pause",
    quizHeading: "1-Minute Sleep Readiness Check",
    planTitle: "7-Day SON Sleep Blueprint",
    planLead: "Check off each nightly habit—progress saves automatically.",
    planProgress: "Completed",
    planReset: "Reset",
    goNutrition: "Open Sleep Nutrition",
  },
  zh: {
    kicker: "互动疗愈空间 · SON SLEEP LAB",
    titleThin: "SON 互动 ",
    titleBold: "睡眠实验室",
    lead: "体验颂钵伴音呼吸训练、1 分钟睡眠自测与自动保存的 7 天好眠清单。",
    tabBreath: "1. 呼吸引导与颂钵",
    tabQuiz: "2. 1 分钟自测",
    tabPlan: "3. 7 天好眠打卡",
    deviceBarConnected: "已连接设备",
    deviceBarEmpty: "暂未连接智能手表或 EEG",
    deviceInspect: "查看专属健康面板",
    deviceConnect: "前往设备中心",
    breathTitle: "睡前神经放松呼吸练习",
    mode478: "4-7-8 深睡呼吸",
    modeBox: "4-4-4-4 盒式平静",
    chimeOn: "颂钵提示音：开启",
    chimeOff: "颂钵提示音：关闭",
    restPhase: "轻缓停顿",
    quizHeading: "1 分钟睡眠就绪度自测",
    planTitle: "7 天 SON 好眠习惯清单",
    planLead: "每晚勾选完成项目，系统自动为您保存进度。",
    planProgress: "已完成",
    planReset: "重置",
    goNutrition: "前往睡眠营养指南",
  },
};

export default function SleepLabClient() {
  const { locale } = useLocale();
  const c = LAB_COPY[locale];
  const aiCopy = COPY[locale].ai;

  const [activeTab, setActiveTab] = useState<LabTab>("breath");
  const [connectedId] = useWearableStorage();
  const activeDevice = getWearableById(connectedId);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  // Breathing Studio
  const [breathMode, setBreathMode] = useState<BreathMode>("478");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cycles, setCycles] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Quiz & 7-Day Plan
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const { completedDays, toggleDay, resetPlan } = useSevenDayPlanStorage();

  const playTibetanChime = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      [216, 432, 648].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        const peak = i === 0 ? 0.08 : i === 1 ? 0.035 : 0.015;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.45);
      });
    } catch {
      // Ignore Web Audio errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhase((curr) => {
          playTibetanChime();
          if (breathMode === "478") {
            if (curr === "inhale") {
              setSecondsLeft(7);
              return "hold";
            }
            if (curr === "hold") {
              setSecondsLeft(8);
              return "exhale";
            }
            setCycles((n) => n + 1);
            setSecondsLeft(4);
            return "inhale";
          } else {
            if (curr === "inhale") {
              setSecondsLeft(4);
              return "hold";
            }
            if (curr === "hold") {
              setSecondsLeft(4);
              return "exhale";
            }
            if (curr === "exhale") {
              setSecondsLeft(4);
              return "rest";
            }
            setCycles((n) => n + 1);
            setSecondsLeft(4);
            return "inhale";
          }
        });
        return prev;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, breathMode, playTibetanChime]);

  const handleToggleBreath = () => {
    if (running) {
      setRunning(false);
      setPhase("idle");
      setSecondsLeft(4);
    } else {
      setPhase("inhale");
      setSecondsLeft(4);
      setRunning(true);
      playTibetanChime();
    }
  };

  const switchBreathMode = (mode: BreathMode) => {
    setBreathMode(mode);
    setRunning(false);
    setPhase("idle");
    setSecondsLeft(4);
  };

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

  const phaseText =
    phase === "inhale"
      ? aiCopy.breathInhale
      : phase === "hold"
        ? aiCopy.breathHold
        : phase === "exhale"
          ? aiCopy.breathExhale
          : phase === "rest"
            ? c.restPhase
            : aiCopy.breathReady;

  const orbClass = phase === "rest" ? "exhale" : phase;
  const quizComplete = Object.keys(answers).length === QUIZ_QUESTIONS.length;
  const totalScore = Object.values(answers).reduce((s, v) => s + v, 0);

  return (
    <>
      <Navbar onOpenReserve={openReserve} />
      <PageNavBar
        currentLabel={{
          th: "SON Sleep Lab",
          en: "SON Sleep Lab",
          zh: "SON 睡眠实验室",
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

              {/* Compact Synced Device Status Link */}
              <div className="active-device-banner">
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <Watch size={18} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
                      {activeDevice ? c.deviceBarConnected : c.deviceBarEmpty}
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
                  id="lab-open-device-link"
                  className="btn-secondary"
                  style={{ padding: "0.55rem 0.95rem", fontSize: "0.82rem" }}
                >
                  {activeDevice ? c.deviceInspect : c.deviceConnect}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-breathwork.webp"
                alt="Son Yuke leading evening breathwork"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
          </div>
        </section>

        {/* Focused Tabbed Interactive Workspace (Zero Clutter) */}
        <section className="section">
          <div className="container">
            <div className="mode-pill-row" role="tablist" style={{ marginBottom: "1.75rem" }}>
              <button
                id="lab-tab-breath"
                type="button"
                role="tab"
                aria-selected={activeTab === "breath"}
                className={`mode-pill ${activeTab === "breath" ? "active" : ""}`}
                onClick={() => setActiveTab("breath")}
              >
                {c.tabBreath}
              </button>
              <button
                id="lab-tab-quiz"
                type="button"
                role="tab"
                aria-selected={activeTab === "quiz"}
                className={`mode-pill ${activeTab === "quiz" ? "active" : ""}`}
                onClick={() => setActiveTab("quiz")}
              >
                {c.tabQuiz}
              </button>
              <button
                id="lab-tab-plan"
                type="button"
                role="tab"
                aria-selected={activeTab === "plan"}
                className={`mode-pill ${activeTab === "plan" ? "active" : ""}`}
                onClick={() => setActiveTab("plan")}
              >
                {c.tabPlan} ({completedDays.length}/7)
              </button>
            </div>

            {activeTab === "breath" && (
              <div className="ai-panel" style={{ maxWidth: "720px", margin: "0 auto" }}>
                <h2 style={{ fontSize: "1.45rem", fontWeight: 600, marginBottom: "1rem" }}>
                  {c.breathTitle}
                </h2>

                <div className="mode-pill-row">
                  <button
                    id="lab-mode-478"
                    type="button"
                    className={`mode-pill ${breathMode === "478" ? "active" : ""}`}
                    onClick={() => switchBreathMode("478")}
                  >
                    {c.mode478}
                  </button>
                  <button
                    id="lab-mode-box"
                    type="button"
                    className={`mode-pill ${breathMode === "box" ? "active" : ""}`}
                    onClick={() => switchBreathMode("box")}
                  >
                    {c.modeBox}
                  </button>
                  <button
                    id="lab-sound-toggle"
                    type="button"
                    className={`mode-pill ${soundEnabled ? "sound-on" : ""}`}
                    onClick={() => setSoundEnabled((prev) => !prev)}
                  >
                    {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                    {soundEnabled ? c.chimeOn : c.chimeOff}
                  </button>
                </div>

                <div className="breath-stage">
                  <div className="breath-orb-wrap">
                    <div className="breath-ring-outer" />
                    <div className={`breath-orb ${orbClass}`}>
                      <span className="breath-phase-label">{phaseText}</span>
                      <span className="breath-seconds">
                        {running ? `${secondsLeft}s` : breathMode === "478" ? "4·7·8" : "4·4·4·4"}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
                    <button
                      id="lab-breath-toggle"
                      type="button"
                      className="btn-primary"
                      onClick={handleToggleBreath}
                    >
                      {running ? <Square size={15} /> : <Play size={15} />}
                      {running ? aiCopy.breathStop : aiCopy.breathStart}
                    </button>
                    <span style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                      {aiCopy.breathCycles}:{" "}
                      <strong style={{ color: "var(--gold-light)" }}>{cycles}</strong>
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "quiz" && (
              <div className="ai-panel" style={{ maxWidth: "760px", margin: "0 auto" }}>
                <h2 style={{ fontSize: "1.45rem", fontWeight: 600, marginBottom: "1.25rem" }}>
                  {c.quizHeading}
                </h2>

                {!quizComplete ? (
                  <div style={{ display: "grid", gap: "1.25rem" }}>
                    {QUIZ_QUESTIONS.map((item) => (
                      <div key={item.id}>
                        <div className="quiz-question">{item.q[locale]}</div>
                        <div className="quiz-options">
                          {item.options.map((opt, idx) => {
                            const selected = answers[item.id] === opt.score;
                            return (
                              <button
                                key={idx}
                                id={`lab-quiz-${item.id}-${idx}`}
                                type="button"
                                className={`quiz-option ${selected ? "selected" : ""}`}
                                onClick={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [item.id]: opt.score,
                                  }))
                                }
                              >
                                {opt.label[locale]}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      padding: "1.5rem",
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-gold)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    <div style={{ fontSize: "0.72rem", letterSpacing: "0.18em", color: "var(--gold)", textTransform: "uppercase" }}>
                      SLEEP READINESS INDEX
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", margin: "0.5rem 0 0.85rem" }}>
                      <span className="quiz-result-score">{totalScore}</span>
                      <span style={{ color: "var(--text-muted)" }}>/ 100</span>
                    </div>
                    <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
                      {totalScore >= 80
                        ? {
                            th: "พื้นฐานการนอนของคุณดีมาก ลองต่อยอดด้วยแผน 7 วันเพื่อรักษา Deep Sleep ให้สม่ำเสมอ",
                            en: "Strong foundation—use the 7-Day Blueprint to keep your Deep Sleep steady.",
                            zh: "您的睡眠基础良好，结合 7 天蓝图可巩固每晚深睡节律。",
                          }[locale]
                        : {
                            th: "ระบบประสาทมีความล้าสะสม แนะนำฝึกหายใจ 4-7-8 ก่อนปิดไฟและเช็กเวลาหยุดคาเฟอีนในหน้าโภชนาการ",
                            en: "Mild evening strain detected—pair 4-7-8 breathing with Sleep Nutrition cutoff timing.",
                            zh: "存在晚间压力累积，建议结合 4-7-8 呼吸与睡眠营养时间表调整。",
                          }[locale]}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.25rem" }}>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setActiveTab("plan")}
                      >
                        {c.tabPlan}
                        <ArrowRight size={15} />
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setAnswers({})}
                      >
                        <RotateCcw size={15} />
                        {aiCopy.quizRestart}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "plan" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <h2 style={{ fontSize: "1.45rem", fontWeight: 600 }}>{c.planTitle}</h2>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                      {c.planLead}
                    </p>
                  </div>
                  <div style={{ minWidth: "210px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
                      <span style={{ color: "var(--text-secondary)" }}>{c.planProgress}</span>
                      <strong style={{ color: "var(--gold-light)" }}>
                        {completedDays.length} / {SEVEN_DAY_PLAN.length}
                      </strong>
                    </div>
                    <div className="plan-progress-track">
                      <div
                        className="plan-progress-fill"
                        style={{ width: `${(completedDays.length / SEVEN_DAY_PLAN.length) * 100}%` }}
                      />
                    </div>
                    {completedDays.length > 0 && (
                      <button
                        id="plan-reset-btn"
                        type="button"
                        className="btn-ghost"
                        style={{ fontSize: "0.76rem", marginTop: "0.35rem" }}
                        onClick={resetPlan}
                      >
                        <RotateCcw size={12} />
                        {c.planReset}
                      </button>
                    )}
                  </div>
                </div>

                <div className="plan-grid">
                  {SEVEN_DAY_PLAN.map((item) => {
                    const checked = completedDays.includes(item.day);
                    return (
                      <button
                        key={item.day}
                        id={`plan-day-${item.day}`}
                        type="button"
                        className={`plan-day-card ${checked ? "checked" : ""}`}
                        onClick={() => toggleDay(item.day)}
                      >
                        <div style={{ color: checked ? "var(--gold-light)" : "var(--text-muted)", marginTop: "0.15rem", flexShrink: 0 }}>
                          {checked ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                        </div>
                        <div>
                          <div style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.14em", color: "var(--gold)", textTransform: "uppercase" }}>
                            DAY 0{item.day} · {item.pillar}
                          </div>
                          <div
                            style={{
                              fontSize: "0.98rem",
                              fontWeight: 600,
                              color: "var(--text-primary)",
                              marginTop: "0.18rem",
                              textDecoration: checked ? "line-through" : "none",
                              opacity: checked ? 0.85 : 1,
                            }}
                          >
                            {item.title[locale]}
                          </div>
                          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.25rem", lineHeight: 1.6 }}>
                            {item.action[locale]}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="hub-bottom-links" style={{ marginTop: "2.25rem" }}>
              <Link href="/devices" className="btn-secondary">
                <Watch size={15} />
                {c.deviceConnect}
              </Link>
              <Link href="/nutrition" className="btn-primary">
                <Utensils size={15} />
                {c.goNutrition}
                <ArrowRight size={15} />
              </Link>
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
