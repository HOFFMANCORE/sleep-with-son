"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bluetooth,
  CheckCircle2,
  Circle,
  Moon,
  Play,
  RotateCcw,
  Square,
  Unlink,
  Utensils,
  Volume2,
  VolumeX,
  Watch,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { COPY, type Locale } from "@/data/translations";
import {
  DEFAULT_TELEMETRY,
  QUIZ_QUESTIONS,
  SEVEN_DAY_PLAN,
  WEARABLE_DEVICES,
  getWearableById,
  type WearableId,
  type WearablePreset,
} from "@/data/wearables";
import {
  useSevenDayPlanStorage,
  useWearableStorage,
} from "@/hooks/useSleepStorage";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";
import { WearableDeviceIcon } from "./WearableMockupModal";

type BreathMode = "478" | "box";
type BreathPhase = "idle" | "inhale" | "hold" | "exhale" | "rest";

const LAB_COPY: Record<
  Locale,
  {
    backHome: string;
    kicker: string;
    titleThin: string;
    titleBold: string;
    lead: string;
    jumpWearable: string;
    jumpBreath: string;
    jumpPlan: string;
    goNutrition: string;
    wearableKicker: string;
    wearableTitle: string;
    wearableLead: string;
    pairing: string;
    connected: string;
    connectAction: string;
    disconnectAction: string;
    demoTag: string;
    breathKicker: string;
    breathTitle: string;
    mode478: string;
    modeBox: string;
    chimeOn: string;
    chimeOff: string;
    restPhase: string;
    quizKicker: string;
    quizHeading: string;
    planKicker: string;
    planTitle: string;
    planLead: string;
    planProgress: string;
    planReset: string;
  }
> = {
  th: {
    backHome: "กลับหน้าแรก",
    kicker: "INTERACTIVE SANCTUARY · SON SLEEP LAB",
    titleThin: "ห้องปฏิบัติการ ",
    titleBold: "ฝึกการนอนกับพี่สน",
    lead: "ทดลองใช้งานฟีเจอร์หลักของ SON Sleep AI ได้จริงทันที ทั้งโหมดจำลองเชื่อมต่อ Smartwatch / อุปกรณ์สุขภาพ สตูดิโอฝึกหายใจพร้อมเสียงขันทิเบต และแผนปรับการนอน 7 วันที่คุณติ๊กติดตามผลได้ทุกคืน",
    jumpWearable: "1. เชื่อม Smartwatch (Demo)",
    jumpBreath: "2. สตูดิโอหายใจ & เสียงบำบัด",
    jumpPlan: "3. ประเมิน & แผนการนอน 7 วัน",
    goNutrition: "ไปหน้าโภชนาการการนอน",
    wearableKicker: "WEARABLE & EEG SYNC · INTERACTIVE MOCKUP",
    wearableTitle: "เชื่อมต่อ Smartwatch หรืออุปกรณ์สุขภาพ (โหมดจำลอง)",
    wearableLead:
      "คลิกเลือกอุปกรณ์ที่คุณใช้งานอยู่ เพื่อดูตัวอย่างการดึงค่า Sleep Score, อัตราการเต้นหัวใจขณะพัก, HRV และช่วง Deep Sleep เข้าสู่ SON Sleep AI ทันที",
    pairing: "กำลังจับคู่...",
    connected: "เชื่อมต่อแล้ว · Demo",
    connectAction: "จำลองเชื่อมต่อ",
    disconnectAction: "ยกเลิกการเชื่อมต่อ",
    demoTag:
      "* โหมดจำลองการทำงาน (UI Mockup) เพื่อสาธิตแนวทางการซิงก์อุปกรณ์สุขภาพในอนาคต ยังไม่มีการเชื่อมต่อฮาร์ดแวร์จริงและไม่ใช่การตรวจวินิจฉัยทางการแพทย์",
    breathKicker: "BREATHWORK & ACOUSTIC STUDIO",
    breathTitle: "ฝึกหายใจคลายระบบประสาทก่อนนอน",
    mode478: "4-7-8 หลับลึก (Deep Sleep)",
    modeBox: "4-4-4-4 สงบนิ่ง (Box Calm)",
    chimeOn: "เสียงขันทิเบต: เปิด",
    chimeOff: "เสียงขันทิเบต: ปิด",
    restPhase: "พักนิ่งเบา ๆ",
    quizKicker: "SLEEP READINESS & 7-DAY BLUEPRINT",
    quizHeading: "ประเมินความพร้อมการนอน 1 นาที",
    planKicker: "INTERACTIVE 7-DAY TRACKER",
    planTitle: "เช็กลิสต์แผนฟื้นฟูการนอน 7 วัน (บันทึกอัตโนมัติ)",
    planLead: "ลองทำตามวันละ 1 กิจวัตรแล้วกดติ๊กแต่ละคืน ระบบจะจดจำความคืบหน้าไว้บนอุปกรณ์นี้ทันที",
    planProgress: "ทำสำเร็จแล้ว",
    planReset: "รีเซ็ตเช็กลิสต์",
  },
  en: {
    backHome: "Back to Home",
    kicker: "INTERACTIVE SANCTUARY · SON SLEEP LAB",
    titleThin: "Interactive ",
    titleBold: "SON Sleep Lab",
    lead: "Experience the core interactive tools behind SON Sleep AI—test our Smartwatch & EEG mockup pairing, practice guided breathwork with optional Tibetan bowl chimes, and track your 7-Day Sleep Blueprint.",
    jumpWearable: "1. Smartwatch Sync (Demo)",
    jumpBreath: "2. Breathing & Sound Studio",
    jumpPlan: "3. Quiz & 7-Day Plan",
    goNutrition: "Open Sleep Nutrition Lab",
    wearableKicker: "WEARABLE & EEG SYNC · INTERACTIVE MOCKUP",
    wearableTitle: "Connect Your Smartwatch or Health Wearable (Demo)",
    wearableLead:
      "Select any supported wearable below to simulate syncing Sleep Score, Resting HR, HRV, and sleep architecture into your live SON Sleep AI dashboard.",
    pairing: "Pairing...",
    connected: "Connected · Demo",
    connectAction: "Simulate Sync",
    disconnectAction: "Disconnect Device",
    demoTag:
      "* Interactive UI mockup illustrating future wearable sync. No live Bluetooth pairing occurs, and metrics are non-medical wellness estimates.",
    breathKicker: "BREATHWORK & ACOUSTIC STUDIO",
    breathTitle: "Guided Evening Breathing Studio",
    mode478: "4-7-8 Deep Sleep",
    modeBox: "4-4-4-4 Box Calm",
    chimeOn: "Tibetan Chime: ON",
    chimeOff: "Tibetan Chime: OFF",
    restPhase: "Soft Pause",
    quizKicker: "SLEEP READINESS & 7-DAY BLUEPRINT",
    quizHeading: "1-Minute Sleep Readiness Check",
    planKicker: "INTERACTIVE 7-DAY TRACKER",
    planTitle: "7-Day SON Sleep Blueprint Checklist",
    planLead: "Check off each nightly habit as you practice—your progress is saved automatically on this browser.",
    planProgress: "Completed",
    planReset: "Reset Checklist",
  },
  zh: {
    backHome: "返回首页",
    kicker: "互动疗愈空间 · SON SLEEP LAB",
    titleThin: "SON 互动",
    titleBold: "睡眠实验室",
    lead: "亲身体验 SON Sleep AI 的核心互动功能：智能手表与 EEG 模拟互联、颂钵伴音呼吸训练，以及可自动记录进度的 7 天好眠习惯打卡计划。",
    jumpWearable: "1. 智能手表模拟连接",
    jumpBreath: "2. 呼吸引导与颂钵",
    jumpPlan: "3. 自测与 7 天计划",
    goNutrition: "前往睡眠营养指南",
    wearableKicker: "智能穿戴与 EEG 互联 · 概念演示",
    wearableTitle: "连接智能手表或健康监测设备（模拟演示）",
    wearableLead:
      "点击下方任意主流穿戴设备，立即预览 Sleep Score、静息心率、HRV 与深睡分期同步至 SON Sleep AI 面板的效果。",
    pairing: "配对中...",
    connected: "已连接 · 演示",
    connectAction: "模拟连接",
    disconnectAction: "断开设备",
    demoTag:
      "* 以上为交互概念演示，不实际连接蓝牙硬件；所展示健康指标仅供生活方式参考，不构成医疗诊断。",
    breathKicker: "呼吸与声波放松工作室",
    breathTitle: "睡前神经放松呼吸练习",
    mode478: "4-7-8 深睡呼吸",
    modeBox: "4-4-4-4 盒式平静呼吸",
    chimeOn: "颂钵提示音：开启",
    chimeOff: "颂钵提示音：关闭",
    restPhase: "轻缓停顿",
    quizKicker: "睡眠状态评估与 7 天蓝图",
    quizHeading: "1 分钟睡眠状态自测",
    planKicker: "7 天好眠习惯打卡",
    planTitle: "7 天 SON 深度睡眠养成清单（自动保存）",
    planLead: "每晚完成一项微习惯即可勾选打卡，进度将自动保存在当前设备浏览器中。",
    planProgress: "已完成",
    planReset: "重置清单",
  },
};

export default function SleepLabClient() {
  const { locale } = useLocale();
  const c = LAB_COPY[locale];
  const aiCopy = COPY[locale].ai;

  // Reserve modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  // Wearable mockup state (SSR-safe persisted)
  const [connectedId, setConnectedId] = useWearableStorage();
  const [pairingId, setPairingId] = useState<WearableId | null>(null);

  // Enhanced breathing studio state
  const [breathMode, setBreathMode] = useState<BreathMode>("478");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cycles, setCycles] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Quiz & 7-day plan state (SSR-safe persisted)
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const { completedDays, toggleDay, resetPlan } = useSevenDayPlanStorage();

  const playTibetanChime = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const now = ctx.currentTime;
      const freqs = [216, 432, 648];
      freqs.forEach((freq, i) => {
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
      // Ignore Web Audio errors on unsupported browsers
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

  const handleSelectWearable = (device: WearablePreset) => {
    if (pairingId) return;
    setPairingId(device.id);
    window.setTimeout(() => {
      setPairingId(null);
      setConnectedId(device.id);
    }, 800);
  };

  const handleDisconnectWearable = () => {
    setConnectedId(null);
  };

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

  const activeDevice = getWearableById(connectedId);
  const displayScore = activeDevice ? activeDevice.score : DEFAULT_TELEMETRY.score;
  const displaySleep = activeDevice ? activeDevice.totalSleep : DEFAULT_TELEMETRY.totalSleep;
  const displayHr = activeDevice ? activeDevice.restingHr : DEFAULT_TELEMETRY.restingHr;
  const displayExtraLabel = activeDevice
    ? activeDevice.extraLabel[locale]
    : DEFAULT_TELEMETRY.extraLabel[locale];
  const displayExtraVal = activeDevice
    ? activeDevice.extraValue
    : DEFAULT_TELEMETRY.extraValue;
  const displayStages = activeDevice ? activeDevice.stages : DEFAULT_TELEMETRY.stages;

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const scoreProgress = circumference * (1 - displayScore / 100);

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

      <main>
        {/* Subpage Hero */}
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
                <a href="#wearables" className="mode-pill active">
                  <Watch size={14} />
                  {c.jumpWearable}
                </a>
                <a href="#breathing" className="mode-pill">
                  {c.jumpBreath}
                </a>
                <a href="#plan-7day" className="mode-pill">
                  {c.jumpPlan}
                </a>
                <Link href="/nutrition" className="mode-pill">
                  <Utensils size={14} />
                  {c.goNutrition}
                </Link>
              </div>
            </div>

            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-breathwork.webp"
                alt="Son Yuke practicing serene sleep breathwork in sanctuary lighting"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Smartwatch & Wearable Mockup Hub */}
        <section id="wearables" className="section" aria-labelledby="wearables-heading">
          <div className="container">
            <span className="kicker">{c.wearableKicker}</span>
            <h2 id="wearables-heading" className="section-title">
              {c.wearableTitle}
            </h2>
            <p className="section-lead">{c.wearableLead}</p>

            <div className="ai-grid">
              {/* Clickable Device List */}
              <div className="ai-panel">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                    }}
                  >
                    <Bluetooth size={15} />
                    <span>SUPPORTED WEARABLES & EEG</span>
                  </div>
                  {connectedId && (
                    <button
                      id="lab-wearable-disconnect"
                      type="button"
                      className="btn-ghost"
                      style={{ fontSize: "0.78rem" }}
                      onClick={handleDisconnectWearable}
                    >
                      <Unlink size={13} />
                      {c.disconnectAction}
                    </button>
                  )}
                </div>

                <div className="wearable-device-grid">
                  {WEARABLE_DEVICES.map((device) => {
                    const isConnected = connectedId === device.id;
                    const isPairing = pairingId === device.id;
                    return (
                      <button
                        key={device.id}
                        id={`lab-device-${device.id}`}
                        type="button"
                        className={`wearable-option ${isConnected ? "connected" : ""}`}
                        disabled={Boolean(pairingId)}
                        onClick={() => handleSelectWearable(device)}
                      >
                        <div className="wearable-option-left">
                          <div className="wearable-icon-box">
                            <WearableDeviceIcon id={device.id} />
                          </div>
                          <div>
                            <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)" }}>
                              {device.name}
                            </div>
                            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.1rem" }}>
                              {device.category[locale]}
                            </div>
                          </div>
                        </div>

                        <div style={{ flexShrink: 0 }}>
                          {isPairing ? (
                            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.78rem", color: "var(--gold-light)" }}>
                              <span className="wearable-spinner" />
                              {c.pairing}
                            </span>
                          ) : isConnected ? (
                            <span className="wearable-status-badge">
                              <CheckCircle2 size={12} />
                              {c.connected}
                            </span>
                          ) : (
                            <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--gold-light)" }}>
                              {c.connectAction}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="disclaimer-note">{c.demoTag}</p>
              </div>

              {/* Live Synchronized SON Sleep AI Card */}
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
                      {activeDevice ? activeDevice.protocol : "SON SLEEP AI · STANDBY"}
                    </div>
                    <div className="device-greeting">
                      {activeDevice ? activeDevice.name : aiCopy.deviceGreeting}
                    </div>
                    <div className="device-sub">{aiCopy.devicePrompt}</div>
                  </div>
                  <Moon size={22} style={{ color: "var(--gold)" }} />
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
                      <div className="score-ring-lbl">{aiCopy.deviceScoreLabel}</div>
                    </div>
                  </div>

                  <div className="device-stats">
                    <div className="stat-box">
                      <div className="stat-box-lbl">{aiCopy.deviceTotalSleep}</div>
                      <div className="stat-box-val">{displaySleep}</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-box-lbl">{aiCopy.deviceRestingHr}</div>
                      <div className="stat-box-val">{displayHr}</div>
                    </div>
                    <div className="stat-box" style={{ gridColumn: "1 / -1" }}>
                      <div className="stat-box-lbl">{displayExtraLabel}</div>
                      <div className="stat-box-val" style={{ color: "var(--gold-light)" }}>
                        {displayExtraVal}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="sleep-stage-bar" aria-label="Sleep stage breakdown">
                    <span style={{ width: `${displayStages.awake}%`, background: "#b87e66", transition: "width 0.45s ease" }} />
                    <span style={{ width: `${displayStages.light}%`, background: "#8aa392", transition: "width 0.45s ease" }} />
                    <span style={{ width: `${displayStages.rem}%`, background: "#c9a86a", transition: "width 0.45s ease" }} />
                    <span style={{ width: `${displayStages.deep}%`, background: "#f3ede2", transition: "width 0.45s ease" }} />
                  </div>
                  <div className="stage-legend">
                    <span><i className="stage-dot" style={{ background: "#b87e66" }} />Awake {displayStages.awake}%</span>
                    <span><i className="stage-dot" style={{ background: "#8aa392" }} />Light {displayStages.light}%</span>
                    <span><i className="stage-dot" style={{ background: "#c9a86a" }} />REM {displayStages.rem}%</span>
                    <span><i className="stage-dot" style={{ background: "#f3ede2" }} />Deep {displayStages.deep}%</span>
                  </div>
                </div>

                <div
                  style={{
                    padding: "1rem 1.2rem",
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
                    <div style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--gold-light)" }}>
                      SON Sleep AI Coach Insight
                    </div>
                    <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.25rem", lineHeight: 1.6 }}>
                      {activeDevice
                        ? activeDevice.aiInsight[locale]
                        : aiCopy.deviceSession}
                    </div>
                  </div>
                  <Activity size={18} style={{ color: "var(--gold)", flexShrink: 0 }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Breathing Studio + 1-Min Quiz */}
        <section id="breathing" className="section section-surface" aria-labelledby="breathing-heading">
          <div className="container">
            <div className="ai-grid" style={{ marginTop: 0 }}>
              {/* Breathing & Sound Bowl Studio */}
              <div className="ai-panel">
                <span className="kicker">{c.breathKicker}</span>
                <h2 id="breathing-heading" style={{ fontSize: "1.55rem", fontWeight: 600, marginBottom: "1rem" }}>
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
                        {running
                          ? `${secondsLeft}s`
                          : breathMode === "478"
                            ? "4·7·8"
                            : "4·4·4·4"}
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

              {/* 1-Minute Sleep Readiness Assessment */}
              <div className="ai-panel">
                <span className="kicker">{c.quizKicker}</span>
                <h2 style={{ fontSize: "1.55rem", fontWeight: 600, marginBottom: "1.15rem" }}>
                  {c.quizHeading}
                </h2>

                {!quizComplete ? (
                  <div style={{ display: "grid", gap: "1.15rem" }}>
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
                    <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
                      {totalScore >= 80
                        ? {
                            th: "พื้นฐานดีมาก ลองติ๊กเช็กลิสต์ 7 วันด้านล่างเพื่อยกระดับ Deep Sleep ให้สม่ำเสมอทุกคืน",
                            en: "Strong foundation—use the 7-Day Blueprint below to lock in nightly consistency.",
                            zh: "您的睡眠基础良好，结合下方 7 天蓝图可进一步稳定深睡节律。",
                          }[locale]
                        : {
                            th: "ร่างกายมีความล้าสะสม แนะนำเริ่มฝึกหายใจ 4-7-8 ด้านข้างควบคู่กับเช็กลิสต์ 7 วัน และเช็กเวลากิน-ดื่มในหน้าโภชนาการ",
                            en: "Accumulated evening tension detected—pair 4-7-8 breathing with the 7-Day Blueprint and Sleep Nutrition timing.",
                            zh: "存在晚间压力累积，建议配合左侧 4-7-8 呼吸与下方 7 天计划，并查看睡眠营养时间表。",
                          }[locale]}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.25rem" }}>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => openReserve(`Sleep Lab Priority Waitlist (Score: ${totalScore}/100)`)}
                      >
                        {aiCopy.quizReserve}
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
            </div>
          </div>
        </section>

        {/* Section 3: Interactive 7-Day Sleep Blueprint Checklist */}
        <section id="plan-7day" className="section" aria-labelledby="plan-heading">
          <div className="container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <span className="kicker">{c.planKicker}</span>
                <h2 id="plan-heading" className="section-title">
                  {c.planTitle}
                </h2>
                <p className="section-lead">{c.planLead}</p>
              </div>
              <div style={{ minWidth: "220px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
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
                    style={{ fontSize: "0.76rem", marginTop: "0.45rem" }}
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
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          marginTop: "0.2rem",
                          textDecoration: checked ? "line-through" : "none",
                          opacity: checked ? 0.85 : 1,
                        }}
                      >
                        {item.title[locale]}
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.3rem", lineHeight: 1.65 }}>
                        {item.action[locale]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: "2.25rem", display: "flex", flexWrap: "wrap", gap: "0.9rem" }}>
              <Link href="/nutrition" className="btn-primary">
                <Utensils size={16} />
                {c.goNutrition}
                <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => openReserve()}
              >
                {COPY[locale].nav.reserve}
              </button>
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
