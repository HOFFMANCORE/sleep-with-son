"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Moon,
  Play,
  RotateCcw,
  Square,
  Utensils,
  Watch,
} from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import {
  DEFAULT_TELEMETRY,
  QUIZ_QUESTIONS,
  getWearableById,
  type WearablePreset,
} from "@/data/wearables";
import { useWearableStorage } from "@/hooks/useSleepStorage";
import WearableMockupModal from "./WearableMockupModal";

interface SleepAiSectionProps {
  locale: Locale;
  onOpenReserve: (packageName?: string) => void;
}

type BreathPhase = "idle" | "inhale" | "hold" | "exhale";

const EXTRA_COPY: Record<
  Locale,
  {
    connectBtn: string;
    switchBtn: string;
    demoConnected: string;
    unpairedHint: string;
    openLabBtn: string;
    openNutritionBtn: string;
  }
> = {
  th: {
    connectBtn: "เชื่อมต่อ Smartwatch / อุปกรณ์สุขภาพ (Demo)",
    switchBtn: "เปลี่ยนอุปกรณ์",
    demoConnected: "เชื่อมต่อแล้ว · Demo",
    unpairedHint: "จำลองการเชื่อมต่อ Apple Watch, Garmin, Oura, Fitbit หรือ EEG",
    openLabBtn: "เปิด SON Sleep Lab เต็มรูปแบบ",
    openNutritionBtn: "คู่มือโภชนาการการนอน",
  },
  en: {
    connectBtn: "Connect Smartwatch / Health Device (Demo)",
    switchBtn: "Switch Device",
    demoConnected: "Connected · Demo",
    unpairedHint: "Simulate pairing Apple Watch, Garmin, Oura, Fitbit, or EEG",
    openLabBtn: "Open Full SON Sleep Lab",
    openNutritionBtn: "Sleep Nutrition Lab",
  },
  zh: {
    connectBtn: "连接智能手表 / 健康设备 (演示)",
    switchBtn: "切换设备",
    demoConnected: "已连接 · 演示",
    unpairedHint: "模拟连接 Apple Watch、Garmin、Oura、Fitbit 或 EEG 头环",
    openLabBtn: "打开完整版 SON 睡眠实验室",
    openNutritionBtn: "进入睡眠营养指南",
  },
};

export default function SleepAiSection({
  locale,
  onOpenReserve,
}: SleepAiSectionProps) {
  const t = COPY[locale].ai;
  const ex = EXTRA_COPY[locale];
  const [activeTab, setActiveTab] = useState<"breath" | "quiz">("breath");
  const [wearableModalOpen, setWearableModalOpen] = useState(false);
  const [connectedId, setConnectedId] = useWearableStorage();

  // 4-7-8 Breathing Pacer state
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cycles, setCycles] = useState(0);

  // Sleep Readiness Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleSelectDevice = (device: WearablePreset | null) => {
    setConnectedId(device ? device.id : null);
  };

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        setPhase((curr) => {
          if (curr === "inhale") {
            setSecondsLeft(7);
            return "hold";
          }
          if (curr === "hold") {
            setSecondsLeft(8);
            return "exhale";
          }
          setCycles((c) => c + 1);
          setSecondsLeft(4);
          return "inhale";
        });
        return prev;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running]);

  const handleToggleBreath = () => {
    if (running) {
      setRunning(false);
      setPhase("idle");
      setSecondsLeft(4);
    } else {
      setPhase("inhale");
      setSecondsLeft(4);
      setRunning(true);
    }
  };

  const phaseText =
    phase === "inhale"
      ? t.breathInhale
      : phase === "hold"
        ? t.breathHold
        : phase === "exhale"
          ? t.breathExhale
          : t.breathReady;

  const answeredCount = Object.keys(answers).length;
  const quizComplete = answeredCount === QUIZ_QUESTIONS.length;
  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);

  const quizRecommendation = () => {
    if (totalScore >= 80) {
      return {
        th: "พื้นฐานการนอนดีเยี่ยม แนะนำยกระดับด้วย Sound Healing, Aromatherapy และ SON Sleep AI เพื่อรักษาความนิ่งในทุกคืน",
        en: "Strong sleep foundation—elevate your nights with Sound Bath acoustics, Aromatherapy & SON Sleep AI consistency.",
        zh: "您的睡眠基础良好，建议结合颂钵声浴、晚安芳疗与 SON Sleep AI 进一步巩固深睡节律。",
      }[locale];
    }
    if (totalScore >= 55) {
      return {
        th: "ร่างกายกำลังส่งสัญญาณความล้าสะสม แนะนำเริ่มด้วย Breathwork 4-7-8 + Sleep Environment และแพ็กเกจ 10 ครั้งเพื่อปรับกิจวัตร 21 วัน",
        en: "Mild accumulated tension detected—start with 4-7-8 Breathwork, Sleep Sanctuary Design & our 21-Day habit ritual.",
        zh: "存在轻度压力累积，建议从 4-7-8 呼吸法、卧室环境优化与 21 天睡眠重塑计划开始。",
      }[locale];
    }
    return {
      th: "ระบบประสาทของคุณตื่นตัวสูงก่อนนอน แนะนำโปรแกรม Deep Rest ครบ 10 ศาสตร์ พร้อม Yoga Nidra, Sound Bath และแผนฟื้นฟูการนอน 7–90 วัน",
      en: "High evening nervous-system alertness—our full 10-pillar Deep Rest workshop with Yoga Nidra & Sound Bath is tailored for you.",
      zh: "睡前神经较为紧绷，强烈推荐完整体验十大体系深度休憩工坊，配合瑜伽休息术与声浴彻底释放压力。",
    }[locale];
  };

  const activeDevice = getWearableById(connectedId);
  const displayScore = activeDevice ? activeDevice.score : DEFAULT_TELEMETRY.score;
  const displaySleep = activeDevice ? activeDevice.totalSleep : DEFAULT_TELEMETRY.totalSleep;
  const displayHr = activeDevice ? activeDevice.restingHr : DEFAULT_TELEMETRY.restingHr;
  const displayStages = activeDevice ? activeDevice.stages : DEFAULT_TELEMETRY.stages;

  // Ring stroke calculation
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const scoreProgress = circumference * (1 - displayScore / 100);

  return (
    <section id="sleep-ai" className="section" aria-labelledby="ai-heading">
      <div className="container">
        <span className="kicker">{t.kicker}</span>
        <h2 id="ai-heading" className="section-title">
          {t.title}
        </h2>
        <p className="section-lead">{t.lead}</p>

        <div className="ai-grid">
          {/* Interactive Experience Column */}
          <div className="ai-panel">
            <div>
              <div className="ai-tabs" role="tablist">
                <button
                  id="ai-tab-breath"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "breath"}
                  className={`ai-tab-btn ${activeTab === "breath" ? "active" : ""}`}
                  onClick={() => setActiveTab("breath")}
                >
                  {t.tabBreath}
                </button>
                <button
                  id="ai-tab-quiz"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "quiz"}
                  className={`ai-tab-btn ${activeTab === "quiz" ? "active" : ""}`}
                  onClick={() => setActiveTab("quiz")}
                >
                  {t.tabQuiz}
                </button>
              </div>

              {activeTab === "breath" ? (
                <div className="breath-stage">
                  <h3
                    className="font-thai-serif"
                    style={{ fontSize: "1.3rem", fontWeight: 500 }}
                  >
                    {t.breathTitle}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-secondary)",
                      maxWidth: "420px",
                      marginTop: "0.45rem",
                    }}
                  >
                    {t.breathSubtitle}
                  </p>

                  <div className="breath-orb-wrap">
                    <div className="breath-ring-outer" />
                    <div className={`breath-orb ${phase}`}>
                      <span className="breath-phase-label">{phaseText}</span>
                      <span className="breath-seconds">
                        {running ? `${secondsLeft}s` : "4·7·8"}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      flexWrap: "wrap",
                      justifyContent: "center",
                    }}
                  >
                    <button
                      id="breath-toggle-btn"
                      type="button"
                      className="btn-primary"
                      onClick={handleToggleBreath}
                    >
                      {running ? <Square size={15} /> : <Play size={15} />}
                      {running ? t.breathStop : t.breathStart}
                    </button>
                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {t.breathCycles}:{" "}
                      <strong style={{ color: "var(--gold-light)" }}>{cycles}</strong>
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <h3
                    className="font-thai-serif"
                    style={{ fontSize: "1.25rem", fontWeight: 500, marginBottom: "1.25rem" }}
                  >
                    {t.quizTitle}
                  </h3>

                  {!quizComplete ? (
                    <div style={{ display: "grid", gap: "1.25rem" }}>
                      {QUIZ_QUESTIONS.map((item) => (
                        <div key={item.id}>
                          <div className="quiz-question">{item.q[locale]}</div>
                          <div className="quiz-options">
                            {item.options.map((opt, idx) => {
                              const isSelected = answers[item.id] === opt.score;
                              return (
                                <button
                                  key={idx}
                                  id={`quiz-${item.id}-${idx}`}
                                  type="button"
                                  className={`quiz-option ${isSelected ? "selected" : ""}`}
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
                      <div
                        style={{
                          fontSize: "0.75rem",
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: "var(--gold)",
                        }}
                      >
                        SLEEP READINESS INDEX
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          gap: "0.5rem",
                          margin: "0.5rem 0 1rem",
                        }}
                      >
                        <span className="quiz-result-score">{totalScore}</span>
                        <span style={{ color: "var(--text-muted)" }}>/ 100</span>
                      </div>
                      <p
                        style={{
                          color: "var(--text-secondary)",
                          lineHeight: 1.8,
                          fontSize: "0.94rem",
                        }}
                      >
                        {quizRecommendation()}
                      </p>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.85rem",
                          marginTop: "1.5rem",
                        }}
                      >
                        <button
                          id="quiz-reserve-btn"
                          type="button"
                          className="btn-primary"
                          onClick={() =>
                            onOpenReserve(
                              `Priority Waitlist (Sleep Readiness Score: ${totalScore}/100)`
                            )
                          }
                        >
                          {t.quizReserve}
                        </button>
                        <button
                          id="quiz-reset-btn"
                          type="button"
                          className="btn-secondary"
                          onClick={() => setAnswers({})}
                        >
                          <RotateCcw size={15} />
                          {t.quizRestart}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Direct links to dedicated interactive pages */}
              <div className="ai-cta-strip">
                <Link
                  href="/sleep-lab"
                  id="ai-open-sleeplab-btn"
                  className="btn-secondary"
                  style={{ fontSize: "0.84rem", padding: "0.7rem 1.15rem" }}
                >
                  {ex.openLabBtn}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/nutrition"
                  id="ai-open-nutrition-btn"
                  className="btn-ghost"
                  style={{ paddingLeft: "0.35rem" }}
                >
                  <Utensils size={15} />
                  {ex.openNutritionBtn}
                </Link>
              </div>
            </div>
          </div>

          {/* SON Sleep AI App Concept Device + Interactive Smartwatch Mockup */}
          <div className="sleep-ai-device">
            <div className="device-top">
              <div>
                <div
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  SON SLEEP AI · {activeDevice ? activeDevice.name : "CONCEPT"}
                </div>
                <div className="device-greeting">{t.deviceGreeting}</div>
                <div className="device-sub">{t.devicePrompt}</div>
              </div>
              <Moon size={22} style={{ color: "var(--gold)" }} />
            </div>

            {/* Smartwatch / Health Device Connect Mockup Bar */}
            <div className="wearable-bar">
              <div className="wearable-status">
                <Watch size={18} style={{ color: "var(--gold)", flexShrink: 0 }} />
                <div>
                  {activeDevice ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                      <strong style={{ fontSize: "0.86rem" }}>{activeDevice.name}</strong>
                      <span className="wearable-status-badge">
                        <CheckCircle2 size={11} />
                        {ex.demoConnected}
                      </span>
                    </div>
                  ) : (
                    <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                      {ex.unpairedHint}
                    </span>
                  )}
                </div>
              </div>

              <button
                id="wearable-connect-trigger"
                type="button"
                className={activeDevice ? "btn-secondary" : "btn-primary"}
                style={{ padding: "0.52rem 0.95rem", fontSize: "0.8rem" }}
                onClick={() => setWearableModalOpen(true)}
              >
                <Watch size={14} />
                {activeDevice ? ex.switchBtn : ex.connectBtn}
              </button>
            </div>

            <div className="device-score-row">
              <div className="score-ring" aria-label={`Sleep score ${displayScore}`}>
                <svg width="116" height="116" viewBox="0 0 116 116">
                  <circle
                    cx="58"
                    cy="58"
                    r={radius}
                    fill="none"
                    stroke="rgba(243, 237, 226, 0.1)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="58"
                    cy="58"
                    r={radius}
                    fill="none"
                    stroke="#c9a86a"
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={scoreProgress}
                    strokeLinecap="round"
                    transform="rotate(-90 58 58)"
                    style={{ transition: "stroke-dashoffset 0.6s ease" }}
                  />
                </svg>
                <div className="score-ring-text">
                  <div className="score-ring-val">{displayScore}</div>
                  <div className="score-ring-lbl">{t.deviceScoreLabel}</div>
                </div>
              </div>

              <div className="device-stats">
                <div className="stat-box">
                  <div className="stat-box-lbl">{t.deviceTotalSleep}</div>
                  <div className="stat-box-val">{displaySleep}</div>
                </div>
                <div className="stat-box">
                  <div className="stat-box-lbl">{t.deviceRestingHr}</div>
                  <div className="stat-box-val">{displayHr}</div>
                </div>
              </div>
            </div>

            {/* Sleep Stage Visualization */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                }}
              >
                <span>23:00</span>
                <span>
                  {activeDevice
                    ? `${activeDevice.extraLabel[locale]}: ${activeDevice.extraValue}`
                    : "03:00"}
                </span>
                <span>06:42</span>
              </div>
              <div className="sleep-stage-bar" aria-label="Sleep stage distribution">
                <span
                  style={{ width: `${displayStages.awake}%`, background: "#b87e66", transition: "width 0.45s ease" }}
                  title="Awake"
                />
                <span
                  style={{ width: `${displayStages.light}%`, background: "#8aa392", transition: "width 0.45s ease" }}
                  title="Light"
                />
                <span
                  style={{ width: `${displayStages.rem}%`, background: "#c9a86a", transition: "width 0.45s ease" }}
                  title="REM"
                />
                <span
                  style={{ width: `${displayStages.deep}%`, background: "#f3ede2", transition: "width 0.45s ease" }}
                  title="Deep"
                />
              </div>
              <div className="stage-legend">
                <span>
                  <i className="stage-dot" style={{ background: "#b87e66" }} />
                  Awake {displayStages.awake}%
                </span>
                <span>
                  <i className="stage-dot" style={{ background: "#8aa392" }} />
                  Light {displayStages.light}%
                </span>
                <span>
                  <i className="stage-dot" style={{ background: "#c9a86a" }} />
                  REM {displayStages.rem}%
                </span>
                <span>
                  <i className="stage-dot" style={{ background: "#f3ede2" }} />
                  Deep {displayStages.deep}%
                </span>
              </div>
            </div>

            {/* Tonight's Session / Live Insight Card */}
            <div
              style={{
                padding: "1rem 1.25rem",
                background: "var(--bg-warm)",
                border: "1px solid var(--border-gold)",
                borderRadius: "var(--radius-sm)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div>
                <div style={{ fontSize: "0.92rem", fontWeight: 500, color: "var(--text-primary)" }}>
                  {activeDevice ? `AI Insight · ${activeDevice.name}` : t.deviceTonight}
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--gold-light)", marginTop: "0.2rem", lineHeight: 1.5 }}>
                  {activeDevice ? activeDevice.aiInsight[locale] : t.deviceSession}
                </div>
              </div>
              <Activity size={18} style={{ color: "var(--gold)", flexShrink: 0 }} />
            </div>

            {/* App Feature Highlights */}
            <div>
              <div
                style={{
                  fontSize: "0.78rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "0.65rem",
                }}
              >
                {t.appFeaturesTitle}
              </div>
              <div className="ai-feature-list">
                {t.appFeatures.map((feat) => (
                  <div
                    key={feat}
                    style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem" }}
                  >
                    <CheckCircle2
                      size={14}
                      style={{ color: "var(--sage)", flexShrink: 0, marginTop: "0.25rem" }}
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="disclaimer-note" style={{ marginTop: 0 }}>
              {t.deviceDisclaimer}
            </p>
          </div>
        </div>
      </div>

      <WearableMockupModal
        open={wearableModalOpen}
        locale={locale}
        connectedId={connectedId}
        onSelectDevice={handleSelectDevice}
        onClose={() => setWearableModalOpen(false)}
      />
    </section>
  );
}
