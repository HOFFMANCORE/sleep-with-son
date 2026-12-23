"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Globe, TrendingUp } from "lucide-react";
import {
  BRAND_OPTIONS,
  ECOSYSTEM_NODES,
  LAUNCH_ROADMAP,
  PARTNER_CATEGORIES,
} from "@/data/pitchData";

const formatThb = (val: number) =>
  `฿${Math.round(val).toLocaleString("en-US")}`;

export default function PitchDeckClient() {
  // Section 9 exact defaults from CEO concept brief
  const [attendees, setAttendees] = useState(300);
  const [ticketPrice, setTicketPrice] = useState(2990);
  const [sponsorRevenue, setSponsorRevenue] = useState(300000);
  const [merchRevenue, setMerchRevenue] = useState(150000);
  const [totalCost, setTotalCost] = useState(600000);
  const [copied, setCopied] = useState(false);

  const ticketRevenue = attendees * ticketPrice;
  const totalRevenue = ticketRevenue + sponsorRevenue + merchRevenue;
  const preTaxProfit = totalRevenue - totalCost;
  const marginPct =
    totalRevenue > 0 ? ((preTaxProfit / totalRevenue) * 100).toFixed(1) : "0.0";

  const applyPreset = (preset: "mini" | "grand" | "arena") => {
    if (preset === "mini") {
      setAttendees(30);
      setTicketPrice(4590);
      setSponsorRevenue(50000);
      setMerchRevenue(25000);
      setTotalCost(95000);
    } else if (preset === "grand") {
      setAttendees(300);
      setTicketPrice(2990);
      setSponsorRevenue(300000);
      setMerchRevenue(150000);
      setTotalCost(600000);
    } else {
      setAttendees(800);
      setTicketPrice(2990);
      setSponsorRevenue(900000);
      setMerchRevenue(400000);
      setTotalCost(1450000);
    }
  };

  const handleCopyPitchLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ minHeight: "100svh", background: "var(--bg-void)" }}>
      <header className="pitch-header">
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--gold)",
              }}
            >
              EXECUTIVE & PARTNER BRIEFING · UNLISTED ROUTE (/pitch)
            </div>
            <h1
              className="font-thai-serif"
              style={{ fontSize: "1.45rem", fontWeight: 500, marginTop: "0.2rem" }}
            >
              SON WELLNESS — Business Model & 90-Day Launch Plan
            </h1>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button
              id="copy-pitch-url-btn"
              type="button"
              className="btn-secondary"
              style={{ padding: "0.6rem 1.15rem", fontSize: "0.84rem" }}
              onClick={handleCopyPitchLink}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "คัดลอกลิงก์แล้ว" : "คัดลอกลิงก์หน้า Pitch"}
            </button>
            <Link
              id="back-to-public-link"
              href="/"
              className="btn-primary"
              style={{ padding: "0.6rem 1.25rem", fontSize: "0.84rem" }}
            >
              <ArrowLeft size={15} />
              ดูหน้าเว็บฝั่งลูกค้า (/)
            </Link>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
        {/* Section 1: Interactive Event Business Model Calculator */}
        <section aria-labelledby="calc-heading">
          <span className="kicker">SECTION 01 · INTERACTIVE EVENT ECONOMICS</span>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div>
              <h2 id="calc-heading" className="section-title">
                ประมาณการรายได้ต่ออีเวนต์ (ปรับตัวเลขได้ทันที)
              </h2>
              <p className="section-lead" style={{ marginTop: "0.5rem" }}>
                จำลองโมเดลธุรกิจต่อ 1 อีเวนต์สำหรับนำเสนอพี่สน พาร์ตเนอร์โรงแรม และสปอนเซอร์
              </p>
            </div>

            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button
                id="preset-mini-btn"
                type="button"
                className="btn-secondary"
                style={{ padding: "0.5rem 0.9rem", fontSize: "0.8rem" }}
                onClick={() => applyPreset("mini")}
              >
                Mini (30 คน)
              </button>
              <button
                id="preset-grand-btn"
                type="button"
                className="btn-secondary"
                style={{ padding: "0.5rem 0.9rem", fontSize: "0.8rem", borderColor: "var(--gold)" }}
                onClick={() => applyPreset("grand")}
              >
                Grand (300 คน · ค่าเริ่มต้น)
              </button>
              <button
                id="preset-arena-btn"
                type="button"
                className="btn-secondary"
                style={{ padding: "0.5rem 0.9rem", fontSize: "0.8rem" }}
                onClick={() => applyPreset("arena")}
              >
                Flagship Hall (800 คน)
              </button>
            </div>
          </div>

          <div className="pitch-calc-grid">
            <div className="pitch-card">
              <div className="slider-group">
                <div className="slider-header">
                  <label htmlFor="calc-attendees">จำนวนผู้เข้าร่วม (คน)</label>
                  <strong style={{ color: "var(--gold-light)" }}>
                    {attendees.toLocaleString()} คน
                  </strong>
                </div>
                <div className="slider-input-row">
                  <input
                    id="calc-attendees-range"
                    type="range"
                    min={20}
                    max={1000}
                    step={10}
                    className="range-slider"
                    value={attendees}
                    onChange={(e) => setAttendees(Number(e.target.value))}
                  />
                  <input
                    id="calc-attendees"
                    type="number"
                    min={1}
                    className="form-input"
                    value={attendees}
                    onChange={(e) => setAttendees(Math.max(0, Number(e.target.value)))}
                  />
                </div>
              </div>

              <div className="slider-group">
                <div className="slider-header">
                  <label htmlFor="calc-ticket">ราคาบัตรเฉลี่ย / คน (บาท)</label>
                  <strong style={{ color: "var(--gold-light)" }}>
                    {formatThb(ticketPrice)}
                  </strong>
                </div>
                <div className="slider-input-row">
                  <input
                    id="calc-ticket-range"
                    type="range"
                    min={990}
                    max={12900}
                    step={100}
                    className="range-slider"
                    value={ticketPrice}
                    onChange={(e) => setTicketPrice(Number(e.target.value))}
                  />
                  <input
                    id="calc-ticket"
                    type="number"
                    min={0}
                    className="form-input"
                    value={ticketPrice}
                    onChange={(e) => setTicketPrice(Math.max(0, Number(e.target.value)))}
                  />
                </div>
              </div>

              <div className="slider-group">
                <div className="slider-header">
                  <label htmlFor="calc-sponsor">รายได้สปอนเซอร์ (บาท)</label>
                  <strong style={{ color: "var(--gold-light)" }}>
                    {formatThb(sponsorRevenue)}
                  </strong>
                </div>
                <div className="slider-input-row">
                  <input
                    id="calc-sponsor-range"
                    type="range"
                    min={0}
                    max={2000000}
                    step={50000}
                    className="range-slider"
                    value={sponsorRevenue}
                    onChange={(e) => setSponsorRevenue(Number(e.target.value))}
                  />
                  <input
                    id="calc-sponsor"
                    type="number"
                    min={0}
                    className="form-input"
                    value={sponsorRevenue}
                    onChange={(e) => setSponsorRevenue(Math.max(0, Number(e.target.value)))}
                  />
                </div>
              </div>

              <div className="slider-group">
                <div className="slider-header">
                  <label htmlFor="calc-merch">รายได้ขายสินค้า / Sleep Kit หน้างาน (บาท)</label>
                  <strong style={{ color: "var(--gold-light)" }}>
                    {formatThb(merchRevenue)}
                  </strong>
                </div>
                <div className="slider-input-row">
                  <input
                    id="calc-merch-range"
                    type="range"
                    min={0}
                    max={1000000}
                    step={25000}
                    className="range-slider"
                    value={merchRevenue}
                    onChange={(e) => setMerchRevenue(Number(e.target.value))}
                  />
                  <input
                    id="calc-merch"
                    type="number"
                    min={0}
                    className="form-input"
                    value={merchRevenue}
                    onChange={(e) => setMerchRevenue(Math.max(0, Number(e.target.value)))}
                  />
                </div>
              </div>

              <div className="slider-group" style={{ marginBottom: 0 }}>
                <div className="slider-header">
                  <label htmlFor="calc-cost">ต้นทุนรวมทั้งหมด (บาท)</label>
                  <strong style={{ color: "var(--terracotta)" }}>
                    {formatThb(totalCost)}
                  </strong>
                </div>
                <div className="slider-input-row">
                  <input
                    id="calc-cost-range"
                    type="range"
                    min={50000}
                    max={3000000}
                    step={25000}
                    className="range-slider"
                    value={totalCost}
                    onChange={(e) => setTotalCost(Number(e.target.value))}
                  />
                  <input
                    id="calc-cost"
                    type="number"
                    min={0}
                    className="form-input"
                    value={totalCost}
                    onChange={(e) => setTotalCost(Math.max(0, Number(e.target.value)))}
                  />
                </div>
              </div>
            </div>

            <div className="pitch-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div className="kpi-big-grid">
                  <div className="kpi-tile">
                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      รายได้รวมต่ออีเวนต์
                    </div>
                    <div className="kpi-tile-val">{formatThb(totalRevenue)}</div>
                  </div>
                  <div className="kpi-tile gold">
                    <div style={{ fontSize: "0.78rem", color: "var(--gold)" }}>
                      กำไรประมาณการก่อนภาษี
                    </div>
                    <div
                      className="kpi-tile-val"
                      style={{
                        color: preTaxProfit >= 0 ? "var(--gold-light)" : "var(--terracotta)",
                      }}
                    >
                      {formatThb(preTaxProfit)}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem 1.25rem",
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "1.25rem",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem" }}>
                    <TrendingUp size={16} style={{ color: "var(--sage)" }} />
                    อัตรากำไรสุทธิ (Operating Margin)
                  </span>
                  <strong
                    className="font-display"
                    style={{ fontSize: "1.6rem", color: "var(--sage)" }}
                  >
                    {marginPct}%
                  </strong>
                </div>

                <div style={{ display: "grid", gap: "0.75rem", fontSize: "0.9rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "0.6rem", borderBottom: "1px solid var(--border-subtle)" }}>
                    <span style={{ color: "var(--text-secondary)" }}>รายได้ค่าบัตร ({attendees} × {formatThb(ticketPrice)})</span>
                    <span>{formatThb(ticketRevenue)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "0.6rem", borderBottom: "1px solid var(--border-subtle)" }}>
                    <span style={{ color: "var(--text-secondary)" }}>รายได้สปอนเซอร์</span>
                    <span>{formatThb(sponsorRevenue)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "0.6rem", borderBottom: "1px solid var(--border-subtle)" }}>
                    <span style={{ color: "var(--text-secondary)" }}>รายได้ขายสินค้าหน้างาน</span>
                    <span>{formatThb(merchRevenue)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-secondary)" }}>หัก ต้นทุนรวม (สถานที่ ทีมงาน อุปกรณ์ การตลาด)</span>
                    <span style={{ color: "var(--terracotta)" }}>-{formatThb(totalCost)}</span>
                  </div>
                </div>
              </div>

              <p className="disclaimer-note">
                * ตัวเลขนี้เป็นการจำลองโมเดลธุรกิจเบื้องต้นเพื่อวางแผน ต้นทุนจริงต้องรวมค่าตัวศิลปิน ทีมผู้เชี่ยวชาญ สถานที่ การตลาด และอุปกรณ์ทั้งหมด
              </p>
            </div>
          </div>
        </section>

        <div className="hairline-divider" style={{ margin: "4rem 0" }} />

        {/* Section 2: SON WELLNESS Business Ecosystem + Brand Architecture */}
        <section aria-labelledby="eco-heading">
          <span className="kicker">SECTION 02 · LONG-TERM ASSET & ECOSYSTEM</span>
          <h2 id="eco-heading" className="section-title">
            SON WELLNESS Business Ecosystem
          </h2>
          <p className="section-lead">
            ไม่ได้จบแค่อีเวนต์ครั้งเดียว แต่สร้างทรัพย์สินทางปัญญา ฐานสมาชิก และรายได้ต่อเนื่อง 6 แกน (เริ่ม 3 แกนแรกก่อน: Event + คอนเทนต์ก่อนนอน + SON Sleep AI)
          </p>

          <div className="pitch-calc-grid" style={{ alignItems: "center" }}>
            <div className="pitch-card" style={{ display: "flex", justifyContent: "center" }}>
              <svg
                viewBox="0 0 440 400"
                width="100%"
                style={{ maxWidth: "440px" }}
                role="img"
                aria-label="SON Wellness 6-node business ecosystem diagram"
              >
                <circle
                  cx="220"
                  cy="200"
                  r="138"
                  fill="none"
                  stroke="rgba(201, 168, 106, 0.25)"
                  strokeDasharray="4 4"
                />
                {ECOSYSTEM_NODES.map((node) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const x = 220 + Math.cos(rad) * 138;
                  const y = 200 + Math.sin(rad) * 138;
                  return (
                    <g key={node.id}>
                      <line
                        x1="220"
                        y1="200"
                        x2={x}
                        y2={y}
                        stroke="rgba(243, 237, 226, 0.14)"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="46"
                        fill="#171a1e"
                        stroke="rgba(201, 168, 106, 0.45)"
                      />
                      <text
                        x={x}
                        y={y - 4}
                        textAnchor="middle"
                        fill="#e0c58f"
                        fontSize="11"
                        fontWeight="600"
                        letterSpacing="1.4"
                      >
                        {node.label}
                      </text>
                      <text
                        x={x}
                        y={y + 13}
                        textAnchor="middle"
                        fill="#b7afa1"
                        fontSize="10"
                      >
                        {node.sub}
                      </text>
                    </g>
                  );
                })}
                <circle
                  cx="220"
                  cy="200"
                  r="62"
                  fill="#1c1916"
                  stroke="#c9a86a"
                  strokeWidth="1.5"
                />
                <text
                  x="220"
                  y="190"
                  textAnchor="middle"
                  fill="#f3ede2"
                  fontSize="16"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  SON
                </text>
                <text
                  x="220"
                  y="207"
                  textAnchor="middle"
                  fill="#c9a86a"
                  fontSize="10"
                  letterSpacing="1.8"
                >
                  WELLNESS
                </text>
                <text
                  x="220"
                  y="222"
                  textAnchor="middle"
                  fill="#847d72"
                  fontSize="8.5"
                  letterSpacing="1"
                >
                  ECOSYSTEM
                </text>
              </svg>
            </div>

            <div className="pitch-card">
              <div
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: "1rem",
                }}
              >
                BRAND ARCHITECTURE OPTIONS
              </div>
              <div style={{ display: "grid", gap: "0.85rem" }}>
                {BRAND_OPTIONS.map((b) => (
                  <div
                    key={b.name}
                    style={{
                      paddingBottom: "0.8rem",
                      borderBottom: "1px solid var(--border-subtle)",
                    }}
                  >
                    <div
                      className="font-display"
                      style={{ fontSize: "1.15rem", color: "var(--text-primary)" }}
                    >
                      {b.name}
                    </div>
                    <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                      {b.positioning}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: "1.35rem",
                  padding: "1rem 1.15rem",
                  background: "var(--bg-surface)",
                  borderRadius: "var(--radius-sm)",
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "flex-start",
                  fontSize: "0.86rem",
                  color: "var(--text-secondary)",
                }}
              >
                <Globe size={18} style={{ color: "var(--gold)", flexShrink: 0, marginTop: "0.15rem" }} />
                <div>
                  <strong style={{ color: "var(--text-primary)" }}>
                    ขยายตลาดสากล & Wellness Tourism (ไทย / อังกฤษ / จีน):
                  </strong>{" "}
                  与SON一起好好睡 · SON 深度睡眠疗愈之旅 รองรับ Sleep Retreat ที่กรุงเทพฯ ภูเก็ต สมุย เชียงใหม่ และหัวหิน
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="hairline-divider" style={{ margin: "4rem 0" }} />

        {/* Section 3: 90-Day Launch Roadmap */}
        <section aria-labelledby="roadmap-heading">
          <span className="kicker">SECTION 03 · 90-DAY EXECUTION PLAN</span>
          <h2 id="roadmap-heading" className="section-title">
            แผนเปิดตัวภายใน 90 วัน
          </h2>

          <div className="roadmap-grid">
            {LAUNCH_ROADMAP.map((phase) => (
              <div key={phase.step} className="pitch-card" style={{ padding: "1.5rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span
                    className="font-display"
                    style={{ fontSize: "1.5rem", color: "var(--gold)" }}
                  >
                    {phase.step}
                  </span>
                  <span
                    style={{
                      fontSize: "0.76rem",
                      color: "var(--text-muted)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {phase.window}
                  </span>
                </div>
                <h3
                  className="font-thai-serif"
                  style={{ fontSize: "1.1rem", fontWeight: 500, marginBottom: "0.85rem" }}
                >
                  {phase.title}
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    display: "grid",
                    gap: "0.6rem",
                    fontSize: "0.84rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.65,
                  }}
                >
                  {phase.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="hairline-divider" style={{ margin: "4rem 0" }} />

        {/* Section 4: 12 Sponsor & Partner Categories */}
        <section aria-labelledby="partners-heading">
          <span className="kicker">SECTION 04 · SPONSORSHIP & PARTNERSHIP MATRIX</span>
          <h2 id="partners-heading" className="section-title">
            12 กลุ่มพันธมิตรและสปอนเซอร์ศักยภาพสูง
          </h2>

          <div className="partner-grid">
            {PARTNER_CATEGORIES.map((p) => (
              <div
                key={p.category}
                className="product-item"
                style={{ padding: "1.25rem 1.35rem" }}
              >
                <div style={{ fontWeight: 500, color: "var(--gold-light)", fontSize: "0.95rem" }}>
                  {p.category}
                </div>
                <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                  {p.synergy}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
