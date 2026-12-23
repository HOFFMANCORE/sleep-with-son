"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bluetooth,
  Brain,
  CheckCircle2,
  Moon,
  Sparkles,
  Unlink,
  Utensils,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/data/translations";
import {
  WEARABLE_DEVICES,
  type WearablePreset,
} from "@/data/wearables";
import { useWearableStorage } from "@/hooks/useSleepStorage";
import Navbar from "./Navbar";
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";
import { WearableDeviceIcon } from "./WearableMockupModal";

interface DeviceDetailClientProps {
  device: WearablePreset;
}

const STAGE_COLORS: Record<"deep" | "rem" | "light" | "awake", string> = {
  deep: "#f3ede2",
  rem: "#c9a86a",
  light: "#8aa392",
  awake: "#b87e66",
};

const STAGE_HEIGHT: Record<"deep" | "rem" | "light" | "awake", number> = {
  deep: 94,
  rem: 74,
  light: 52,
  awake: 28,
};

const STAGE_LABELS: Record<Locale, Record<"deep" | "rem" | "light" | "awake", string>> = {
  th: { deep: "หลับลึก (Deep)", rem: "หลับฝัน (REM)", light: "หลับเบา (Light)", awake: "ตื่นสั้น (Awake)" },
  en: { deep: "Deep Sleep", rem: "REM Sleep", light: "Light Sleep", awake: "Awake" },
  zh: { deep: "深度睡眠", rem: "REM 梦境", light: "浅度睡眠", awake: "短暂清醒" },
};

const DETAIL_COPY: Record<
  Locale,
  {
    parentCrumb: string;
    connectThis: string;
    connectedBadge: string;
    pairing: string;
    disconnect: string;
    scoreLabel: string;
    sleepLabel: string;
    hrLabel: string;
    metricsTitle: string;
    metricsHint: string;
    optimalLabel: string;
    sonTipLabel: string;
    timelineTitle: string;
    timelineHint: string;
    trendTitle: string;
    week7: string;
    month30: string;
    eegTitle: string;
    eegLead: string;
    nextLab: string;
    nextNutrition: string;
    disclaimer: string;
  }
> = {
  th: {
    parentCrumb: "อุปกรณ์สุขภาพ",
    connectThis: "ตั้งเป็นอุปกรณ์หลัก (Demo)",
    connectedBadge: "เชื่อมต่ออยู่ · Demo",
    pairing: "กำลังเชื่อมต่อ...",
    disconnect: "ยกเลิกการเชื่อมต่อ",
    scoreLabel: "Sleep Score",
    sleepLabel: "เวลานอน",
    hrLabel: "หัวใจขณะพัก",
    metricsTitle: "ค่าสุขภาพเฉพาะรุ่นนี้ (กดแต่ละการ์ดเพื่ออ่านคำอธิบาย)",
    metricsHint: "แตะเลือก 1 ใน 4 ค่าด้านล่างเพื่อดูความหมาย เกณฑ์ที่เหมาะสม และคำแนะนำคืนนี้จากพี่สน",
    optimalLabel: "เกณฑ์ที่เหมาะสม",
    sonTipLabel: "คำแนะนำคืนนี้จาก SON Wellness",
    timelineTitle: "กราฟช่วงการนอนรายชั่วโมง (แตะแต่ละแท่งเพื่อดูรายละเอียด)",
    timelineHint: "เลือกช่วงเวลาเพื่อดูระยะการนอนและอัตราการเต้นหัวใจ",
    trendTitle: "แนวโน้มคะแนนการนอน",
    week7: "7 วันล่าสุด",
    month30: "30 วันล่าสุด",
    eegTitle: "จำลองคลื่นสมอง EEG ระหว่างฝึกผ่อนคลาย",
    eegLead: "กดสลับแต่ละช่วงกิจกรรมเพื่อดูการเปลี่ยนจากคลื่นตื่นเครียด (Beta) สู่คลื่นสงบ (Alpha–Theta)",
    nextLab: "ฝึกหายใจใน Sleep Lab",
    nextNutrition: "เช็กโภชนาการก่อนนอน",
    disclaimer:
      "* แดชบอร์ดนี้ใช้ข้อมูลจำลองเพื่อแสดงแนวคิดการเชื่อมต่ออุปกรณ์สุขภาพแต่ละรุ่น ค่าที่แสดงเป็นข้อมูลเพื่อดูแลสุขภาวะ ไม่ใช่การวินิจฉัยทางการแพทย์",
  },
  en: {
    parentCrumb: "Devices",
    connectThis: "Set as Active Device (Demo)",
    connectedBadge: "Connected · Demo",
    pairing: "Pairing...",
    disconnect: "Disconnect",
    scoreLabel: "Sleep Score",
    sleepLabel: "Total Sleep",
    hrLabel: "Resting HR",
    metricsTitle: "Device-Specific Health Metrics (Tap Any Card)",
    metricsHint: "Select any metric below to inspect its meaning, optimal range, and tonight’s tailored tip.",
    optimalLabel: "Optimal Range",
    sonTipLabel: "Tonight’s SON Wellness Tip",
    timelineTitle: "Overnight Hourly Stage Explorer (Tap Any Bar)",
    timelineHint: "Inspect stage and heart rate hour by hour",
    trendTitle: "Sleep & Recovery Trend",
    week7: "Last 7 Days",
    month30: "Last 30 Days",
    eegTitle: "Interactive EEG Brainwave Shift",
    eegLead: "Switch sessions below to observe active Beta drop while calming Alpha & Theta rise.",
    nextLab: "Open Breathing Studio",
    nextNutrition: "Check Sleep Nutrition",
    disclaimer:
      "* Illustrative concept dashboard showcasing device-tailored metrics. Consumer wearable telemetry is for wellness guidance only, not medical diagnosis.",
  },
  zh: {
    parentCrumb: "健康设备",
    connectThis: "设为当前演示设备",
    connectedBadge: "已连接 · 演示",
    pairing: "配对中...",
    disconnect: "断开连接",
    scoreLabel: "睡眠评分",
    sleepLabel: "总睡眠",
    hrLabel: "静息心率",
    metricsTitle: "该型号专属健康指标（点击卡片查看解析）",
    metricsHint: "点击下方任意指标卡片，查看理想区间、科学含义与今晚建议。",
    optimalLabel: "理想参考区间",
    sonTipLabel: "SON Wellness 今晚建议",
    timelineTitle: "整夜分时段睡眠曲线（点击查看详情）",
    timelineHint: "点击时间柱查看对应分期与心率",
    trendTitle: "睡眠与恢复趋势",
    week7: "近 7 天",
    month30: "近 30 天",
    eegTitle: "EEG 脑波放松变化模拟",
    eegLead: "切换不同放松阶段，直观观察焦虑 Beta 波下降与 Alpha–Theta 平静波上升。",
    nextLab: "前往睡眠实验室",
    nextNutrition: "查看睡眠营养",
    disclaimer:
      "* 本面板为概念演示数据，仅供日常健康参考，不构成医疗诊断。",
  },
};

export default function DeviceDetailClient({ device }: DeviceDetailClientProps) {
  const { locale } = useLocale();
  const c = DETAIL_COPY[locale];

  const [connectedId, setConnectedId] = useWearableStorage();
  const [pairing, setPairing] = useState(false);

  // Interactive selections unique to this device dashboard
  const [selectedMetricIdx, setSelectedMetricIdx] = useState(0);
  const [selectedHourIdx, setSelectedHourIdx] = useState(1);
  const [trendRange, setTrendRange] = useState<"week7" | "month30">("week7");
  const [eegSessionIdx, setEegSessionIdx] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const isConnected = connectedId === device.id;
  const activeMetric = device.specificMetrics[selectedMetricIdx] ?? device.specificMetrics[0];
  const activeHour = device.hourlyTimeline[selectedHourIdx] ?? device.hourlyTimeline[0];
  const activeTrend = device.trends[trendRange];
  const activeEeg = device.eegProfiles?.[eegSessionIdx];

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const scoreProgress = circumference * (1 - device.score / 100);

  const handlePairThis = () => {
    if (pairing) return;
    setPairing(true);
    window.setTimeout(() => {
      setPairing(false);
      setConnectedId(device.id);
    }, 650);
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

  return (
    <>
      <Navbar onOpenReserve={openReserve} />
      <PageNavBar
        parent={{
          href: "/devices",
          label: { th: "อุปกรณ์สุขภาพ", en: "Devices", zh: "健康设备" },
        }}
        currentLabel={{
          th: device.shortName,
          en: device.shortName,
          zh: device.shortName,
        }}
        fallbackHref="/devices"
      />

      <main className="subpage-main">
        {/* Device Switcher Strip + Hero Summary */}
        <section className="subpage-hero compact">
          <div className="container">
            {/* Quick Device Switcher Pills */}
            <div className="mode-pill-row" style={{ marginBottom: "1.5rem" }}>
              {WEARABLE_DEVICES.map((item) => (
                <Link
                  key={item.id}
                  href={`/devices/${item.id}`}
                  id={`switch-device-${item.id}`}
                  className={`mode-pill ${item.id === device.id ? "active" : ""}`}
                >
                  <WearableDeviceIcon id={item.id} />
                  <span>{item.shortName}</span>
                </Link>
              ))}
            </div>

            <div className="device-detail-header">
              <div>
                <span className="kicker">{device.protocol}</span>
                <h1 className="section-title">
                  <strong>{device.name}</strong>
                </h1>
                <p className="section-lead" style={{ marginTop: "0.55rem" }}>
                  {device.aiInsight[locale]}
                </p>

                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.35rem" }}>
                  {isConnected ? (
                    <>
                      <span className="wearable-status-badge" style={{ padding: "0.55rem 0.95rem", fontSize: "0.8rem" }}>
                        <CheckCircle2 size={14} />
                        {c.connectedBadge}
                      </span>
                      <button
                        id="detail-disconnect-btn"
                        type="button"
                        className="btn-secondary"
                        style={{ padding: "0.58rem 1rem", fontSize: "0.84rem" }}
                        onClick={() => setConnectedId(null)}
                      >
                        <Unlink size={14} />
                        {c.disconnect}
                      </button>
                    </>
                  ) : (
                    <button
                      id="detail-connect-btn"
                      type="button"
                      className="btn-primary"
                      disabled={pairing}
                      onClick={handlePairThis}
                    >
                      {pairing ? (
                        <>
                          <span className="wearable-spinner" />
                          <span>{c.pairing}</span>
                        </>
                      ) : (
                        <>
                          <Bluetooth size={15} />
                          <span>{c.connectThis}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Core Score + 3 Key Readings Card */}
              <div className="sleep-ai-device">
                <div className="device-score-row">
                  <div className="score-ring" aria-label={`Sleep score ${device.score}`}>
                    <svg width="116" height="116" viewBox="0 0 116 116">
                      <circle cx="58" cy="58" r={radius} fill="none" stroke="rgba(243,237,226,0.1)" strokeWidth="6" />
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
                      <div className="score-ring-val">{device.score}</div>
                      <div className="score-ring-lbl">{c.scoreLabel}</div>
                    </div>
                  </div>

                  <div className="device-stats">
                    <div className="stat-box">
                      <div className="stat-box-lbl">{c.sleepLabel}</div>
                      <div className="stat-box-val">{device.totalSleep}</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-box-lbl">{c.hrLabel}</div>
                      <div className="stat-box-val">{device.restingHr}</div>
                    </div>
                    <div className="stat-box" style={{ gridColumn: "1 / -1" }}>
                      <div className="stat-box-lbl">{device.extraLabel[locale]}</div>
                      <div className="stat-box-val" style={{ color: "var(--gold-light)" }}>
                        {device.extraValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Exclusive EEG Brainwave Interactive Simulator (shown only on /devices/eeg) */}
        {device.eegProfiles && activeEeg && (
          <section className="section section-surface">
            <div className="container">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--gold)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" }}>
                <Brain size={15} />
                <span>WOBR AI × DEEP PEACE NEURO-FEEDBACK</span>
              </div>
              <h2 className="section-title" style={{ marginTop: "0.45rem" }}>
                {c.eegTitle}
              </h2>
              <p className="section-lead">{c.eegLead}</p>

              <div className="mode-pill-row" style={{ marginTop: "1.35rem" }}>
                {device.eegProfiles.map((prof, idx) => (
                  <button
                    key={prof.sessionKey}
                    id={`eeg-session-${prof.sessionKey}`}
                    type="button"
                    className={`mode-pill ${eegSessionIdx === idx ? "active" : ""}`}
                    onClick={() => setEegSessionIdx(idx)}
                  >
                    {prof.label[locale]}
                  </button>
                ))}
              </div>

              <div className="eeg-wave-grid">
                {activeEeg.bands.map((band) => (
                  <div key={band.name} className="eeg-wave-card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <div>
                        <strong style={{ fontSize: "1.05rem", color: "var(--text-primary)" }}>{band.name}</strong>
                        <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginLeft: "0.5rem" }}>
                          {band.hz}
                        </span>
                      </div>
                      <strong style={{ fontSize: "1.25rem", color: "var(--gold-light)" }}>
                        {band.pct}%
                      </strong>
                    </div>
                    <div className="plan-progress-track">
                      <div
                        className="plan-progress-fill"
                        style={{
                          width: `${band.pct}%`,
                          background: band.name === "Beta" ? "#b87e66" : band.name === "Alpha" ? "#c9a86a" : band.name === "Theta" ? "#8aa392" : "#f3ede2",
                        }}
                      />
                    </div>
                    <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.55rem" }}>
                      {band.meaning[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 1: Interactive 4 Device-Specific Health KPIs */}
        <section className="section">
          <div className="container">
            <h2 className="section-title" style={{ fontSize: "clamp(1.45rem, 2.6vw, 2.05rem)" }}>
              {c.metricsTitle}
            </h2>
            <p className="section-lead" style={{ marginTop: "0.45rem" }}>
              {c.metricsHint}
            </p>

            <div className="device-kpi-selector">
              {device.specificMetrics.map((m, idx) => {
                const selected = idx === selectedMetricIdx;
                return (
                  <button
                    key={m.key}
                    id={`metric-card-${m.key}`}
                    type="button"
                    className={`device-kpi-btn ${selected ? "active" : ""}`}
                    onClick={() => setSelectedMetricIdx(idx)}
                  >
                    <div className="device-kpi-lbl">{m.label[locale]}</div>
                    <div className="device-kpi-val">{m.value}</div>
                    <div className="device-kpi-status">{m.status[locale]}</div>
                  </button>
                );
              })}
            </div>

            {/* Expanded Explanation & Son Tip Panel for the Selected KPI */}
            <div className="metric-detail-panel" id="metric-detail-panel">
              <div className="metric-detail-head">
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", color: "var(--gold)", textTransform: "uppercase" }}>
                    {activeMetric.label[locale]}
                  </div>
                  <div style={{ fontSize: "1.85rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "0.2rem" }}>
                    {activeMetric.value}
                  </div>
                </div>
                <div className="optimal-chip">
                  <span>{c.optimalLabel}:</span>{" "}
                  <strong>{activeMetric.optimalRange}</strong>
                </div>
              </div>

              <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.75, marginTop: "0.9rem" }}>
                {activeMetric.explanation[locale]}
              </p>

              <div className="son-tip-box">
                <Sparkles size={16} style={{ color: "var(--gold)", flexShrink: 0, marginTop: "0.2rem" }} />
                <div>
                  <div style={{ fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.12em", color: "var(--gold)", textTransform: "uppercase" }}>
                    {c.sonTipLabel}
                  </div>
                  <div style={{ fontSize: "0.92rem", color: "var(--text-primary)", marginTop: "0.2rem" }}>
                    {activeMetric.sonTip[locale]}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Hourly Stage Scrubber + 7d/30d Trend Chart */}
        <section className="section section-surface">
          <div className="container">
            <div className="ai-grid" style={{ marginTop: 0 }}>
              {/* Hourly Overnight Stage Bar Inspector */}
              <div className="ai-panel">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--gold)", fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                  <Moon size={14} />
                  <span>HYPNOGRAM TIMELINE</span>
                </div>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 600, marginTop: "0.35rem" }}>
                  {c.timelineTitle}
                </h3>

                <div className="hourly-chart">
                  {device.hourlyTimeline.map((pt, idx) => {
                    const selected = idx === selectedHourIdx;
                    return (
                      <button
                        key={pt.hour}
                        id={`hour-bar-${idx}`}
                        type="button"
                        className={`hourly-bar-col ${selected ? "active" : ""}`}
                        onClick={() => setSelectedHourIdx(idx)}
                      >
                        <div className="hourly-bar-track">
                          <div
                            className="hourly-bar-fill"
                            style={{
                              height: `${STAGE_HEIGHT[pt.stage]}%`,
                              background: STAGE_COLORS[pt.stage],
                            }}
                          />
                        </div>
                        <span className="hourly-bar-lbl">{pt.hour}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Hour Readout */}
                <div className="hourly-readout" id="hourly-readout">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                    <strong style={{ color: "var(--gold-light)", fontSize: "1.05rem" }}>
                      {activeHour.hour} · {STAGE_LABELS[locale][activeHour.stage]}
                    </strong>
                    <span style={{ fontSize: "0.86rem", color: "var(--text-primary)", fontWeight: 600 }}>
                      {activeHour.hr} bpm
                    </span>
                  </div>
                  <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: "0.35rem" }}>
                    {activeHour.note[locale]}
                  </p>
                </div>
              </div>

              {/* 7-Day vs 30-Day Interactive Trend Chart */}
              <div className="ai-panel">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--gold)", fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                      <Activity size={14} />
                      <span>{device.secondaryTrendLabel[locale]}</span>
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 600, marginTop: "0.3rem" }}>
                      {c.trendTitle}
                    </h3>
                  </div>

                  <div className="mode-pill-row" style={{ marginBottom: 0 }}>
                    <button
                      id="trend-week7-btn"
                      type="button"
                      className={`mode-pill ${trendRange === "week7" ? "active" : ""}`}
                      onClick={() => setTrendRange("week7")}
                    >
                      {c.week7}
                    </button>
                    <button
                      id="trend-month30-btn"
                      type="button"
                      className={`mode-pill ${trendRange === "month30" ? "active" : ""}`}
                      onClick={() => setTrendRange("month30")}
                    >
                      {c.month30}
                    </button>
                  </div>
                </div>

                <div className="trend-bars-grid" id="trend-bars-grid">
                  {activeTrend.map((pt) => (
                    <div key={pt.label} className="trend-col">
                      <span className="trend-val">{pt.score}</span>
                      <div className="trend-track">
                        <div className="trend-fill" style={{ height: `${pt.score}%` }} />
                      </div>
                      <span className="trend-lbl">{pt.label}</span>
                      <span className="trend-sub">
                        {pt.secondaryVal} {device.secondaryUnit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="hub-bottom-links" style={{ marginTop: "2rem" }}>
              <Link href="/sleep-lab" className="btn-primary">
                {c.nextLab}
                <ArrowRight size={15} />
              </Link>
              <Link href="/nutrition" className="btn-secondary">
                <Utensils size={15} />
                {c.nextNutrition}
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
