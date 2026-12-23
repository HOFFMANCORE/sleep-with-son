"use client";

import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Moon, Play, RotateCcw, Square } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";

interface SleepAiSectionProps {
  locale: Locale;
  onOpenReserve: (packageName?: string) => void;
}

type BreathPhase = "idle" | "inhale" | "hold" | "exhale";

interface QuizQuestion {
  id: string;
  q: Record<Locale, string>;
  options: { label: Record<Locale, string>; score: number }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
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

export default function SleepAiSection({
  locale,
  onOpenReserve,
}: SleepAiSectionProps) {
  const t = COPY[locale].ai;
  const [activeTab, setActiveTab] = useState<"breath" | "quiz">("breath");

  // 4-7-8 Breathing Pacer state
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cycles, setCycles] = useState(0);

  // Sleep Readiness Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});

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

  // Ring stroke calculation for Score 84
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const scoreProgress = circumference * (1 - 0.84);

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
            </div>
          </div>

          {/* SON Sleep AI App Concept Device */}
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
                  SON SLEEP AI · CONCEPT
                </div>
                <div className="device-greeting">{t.deviceGreeting}</div>
                <div className="device-sub">{t.devicePrompt}</div>
              </div>
              <Moon size={22} style={{ color: "var(--gold)" }} />
            </div>

            <div className="device-score-row">
              <div className="score-ring" aria-label="Sleep score 84">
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
                  />
                </svg>
                <div className="score-ring-text">
                  <div className="score-ring-val">84</div>
                  <div className="score-ring-lbl">{t.deviceScoreLabel}</div>
                </div>
              </div>

              <div className="device-stats">
                <div className="stat-box">
                  <div className="stat-box-lbl">{t.deviceTotalSleep}</div>
                  <div className="stat-box-val">7h 42m</div>
                </div>
                <div className="stat-box">
                  <div className="stat-box-lbl">{t.deviceRestingHr}</div>
                  <div className="stat-box-val">58 bpm</div>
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
                <span>03:00</span>
                <span>06:42</span>
              </div>
              <div className="sleep-stage-bar" aria-label="Sleep stage distribution">
                <span style={{ width: "8%", background: "#b87e66" }} title="Awake" />
                <span style={{ width: "44%", background: "#8aa392" }} title="Light" />
                <span style={{ width: "24%", background: "#c9a86a" }} title="REM" />
                <span style={{ width: "24%", background: "#f3ede2" }} title="Deep" />
              </div>
              <div className="stage-legend">
                <span>
                  <i className="stage-dot" style={{ background: "#b87e66" }} />
                  Awake 8%
                </span>
                <span>
                  <i className="stage-dot" style={{ background: "#8aa392" }} />
                  Light 44%
                </span>
                <span>
                  <i className="stage-dot" style={{ background: "#c9a86a" }} />
                  REM 24%
                </span>
                <span>
                  <i className="stage-dot" style={{ background: "#f3ede2" }} />
                  Deep 24%
                </span>
              </div>
            </div>

            {/* Tonight's Session Card */}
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
                  {t.deviceTonight}
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--gold)", marginTop: "0.15rem" }}>
                  {t.deviceSession}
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
    </section>
  );
}
