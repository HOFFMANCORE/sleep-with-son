"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Watch,
} from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import { useLocale } from "@/context/LocaleContext";
import { getWearableById } from "@/data/wearables";
import { useWearableStorage } from "@/hooks/useSleepStorage";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ReserveModal from "./ReserveModal";
import Footer from "./Footer";

interface PortalCard {
  href: string;
  tag: string;
  image: string;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
}

const PORTAL_CARDS: PortalCard[] = [
  {
    href: "/method",
    tag: "01 · CURRICULUM",
    image: "/images/son-yoga-nidra.webp",
    title: { th: "10 ศาสตร์การนอน", en: "10 Sleep Pillars", zh: "十大睡眠体系" },
    desc: {
      th: "ครบทุกศาสตร์ตั้งแต่ลมหายใจ เสียงบำบัด ถึง EEG",
      en: "Body, mind, nutrition & neuro-tech curriculum",
      zh: "覆盖呼吸、声浴、营养与 EEG 脑波科技",
    },
  },
  {
    href: "/experience",
    tag: "02 · LIVE EVENT",
    image: "/images/son-sound-bath.webp",
    title: { th: "อีเวนต์ 4 ชั่วโมง", en: "4-Hour Sanctuary", zh: "4 小时沉浸盛会" },
    desc: {
      th: "กำหนดการ Deep Rest ในห้อง Ballroom 5 ดาว",
      en: "Five-star ballroom schedule & private Sleep Kit",
      zh: "五星级宴会厅日程与专属 Sleep Kit 礼盒",
    },
  },
  {
    href: "/sleep-lab",
    tag: "03 · INTERACTIVE",
    image: "/images/son-breathwork.webp",
    title: { th: "SON Sleep Lab", en: "SON Sleep Lab", zh: "SON 睡眠实验室" },
    desc: {
      th: "ฝึกหายใจพร้อมเสียงขันทิเบต ประเมิน และแผน 7 วัน",
      en: "Guided breathing, Tibetan chimes & 7-day tracker",
      zh: "颂钵伴音呼吸练习、自测与 7 天计划打卡",
    },
  },
  {
    href: "/devices",
    tag: "04 · WEARABLES",
    image: "/images/son-eeg-tech.webp",
    title: { th: "อุปกรณ์สุขภาพ & EEG", en: "Devices & EEG Hub", zh: "穿戴设备与 EEG" },
    desc: {
      th: "เชื่อม Apple Watch, Garmin, Oura, Fitbit และดูกราฟเฉพาะรุ่น",
      en: "Tailored dashboards for Watch, Garmin, Oura, Fitbit & EEG",
      zh: "连接主流手表/指环/EEG，查看专属健康面板",
    },
  },
  {
    href: "/nutrition",
    tag: "05 · NUTRITION",
    image: "/images/son-tea-ritual.webp",
    title: { th: "โภชนาการเพื่อการนอน", en: "Sleep Nutrition Lab", zh: "睡眠营养指南" },
    desc: {
      th: "คำนวณเวลาหยุดคาเฟอีน-มื้อเย็น และเช็กคะแนนมื้อคืนนี้",
      en: "Bedtime cutoff clock, food explorer & meal score",
      zh: "咖啡因/晚餐时间计算器、助眠食材与评分",
    },
  },
  {
    href: "/packages",
    tag: "06 · PASSES",
    image: "/images/son-sleep-environment.webp",
    title: { th: "แพ็กเกจ & สินค้า", en: "Passes & Collection", zh: "尊享套餐与好物" },
    desc: {
      th: "รอบ 1 ครั้ง / 10 ครั้ง / VIP, Retreat และ SON Collection",
      en: "Flagship passes, 8 program tiers & evening essentials",
      zh: "单次/会员卡、奢华静修营与晚安好物系列",
    },
  },
];

const HOME_COPY: Record<
  Locale,
  {
    exploreKicker: string;
    exploreTitle: string;
    exploreBtn: string;
    deviceCardKicker: string;
    deviceUnpairedTitle: string;
    deviceUnpairedDesc: string;
    deviceOpenHub: string;
    deviceInspect: string;
    philosophyBtn: string;
  }
> = {
  th: {
    exploreKicker: "EXPLORE SON WELLNESS",
    exploreTitle: "เลือกประสบการณ์ที่คุณอยากเริ่มต้น",
    exploreBtn: "เปิดหน้านี้",
    deviceCardKicker: "SMARTWATCH & EEG MOCKUP",
    deviceUnpairedTitle: "เชื่อมต่ออุปกรณ์สุขภาพของคุณ",
    deviceUnpairedDesc:
      "รองรับจำลองการเชื่อมต่อ Apple Watch, Garmin, Oura Ring, Fitbit และสายคาดคลื่นสมอง EEG พร้อมหน้าดูข้อมูลเฉพาะรุ่น",
    deviceOpenHub: "เลือกอุปกรณ์ที่ใช้งาน",
    deviceInspect: "เปิดแดชบอร์ดข้อมูลสุขภาพ",
    philosophyBtn: "สำรวจทั้ง 10 ศาสตร์",
  },
  en: {
    exploreKicker: "EXPLORE SON WELLNESS",
    exploreTitle: "Choose Where to Begin",
    exploreBtn: "Explore",
    deviceCardKicker: "SMARTWATCH & EEG MOCKUP",
    deviceUnpairedTitle: "Connect Your Health Wearable",
    deviceUnpairedDesc:
      "Simulate Apple Watch, Garmin, Oura Ring, Fitbit, or EEG Headband pairing and inspect custom health dashboards.",
    deviceOpenHub: "Select Your Device",
    deviceInspect: "Open Health Dashboard",
    philosophyBtn: "Explore All 10 Pillars",
  },
  zh: {
    exploreKicker: "探索 SON WELLNESS",
    exploreTitle: "选择您想开启的睡眠体验",
    exploreBtn: "进入页面",
    deviceCardKicker: "智能穿戴与 EEG 演示",
    deviceUnpairedTitle: "连接您的智能穿戴设备",
    deviceUnpairedDesc:
      "支持模拟连接 Apple Watch、Garmin、Oura Ring、Fitbit 与 EEG 头环，并查看各型号专属健康数据。",
    deviceOpenHub: "选择健康设备",
    deviceInspect: "查看健康数据面板",
    philosophyBtn: "探索十大睡眠体系",
  },
};

export default function HomePageClient() {
  const { locale } = useLocale();
  const [connectedId] = useWearableStorage();
  const activeDevice = getWearableById(connectedId);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(
    undefined
  );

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

  const h = HOME_COPY[locale];
  const v = COPY[locale].vision;
  const cta = COPY[locale].cta;

  return (
    <>
      <Navbar onOpenReserve={openReserve} />

      <main>
        {/* 1. Sculptural Cutout Hero */}
        <HeroSection locale={locale} onOpenReserve={openReserve} />

        {/* 2. Clean 6-Card Multi-Page Portal Grid (Zero Anchor Clutter) */}
        <section className="section section-surface" aria-labelledby="portal-heading">
          <div className="container">
            <span className="kicker">{h.exploreKicker}</span>
            <h2 id="portal-heading" className="section-title">
              {h.exploreTitle}
            </h2>

            <div className="portal-grid">
              {PORTAL_CARDS.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  id={`portal-card-${card.href.replace("/", "")}`}
                  className="portal-card"
                >
                  <div className="portal-card-photo">
                    <Image
                      src={card.image}
                      alt={card.title[locale]}
                      fill
                      loading="eager"
                      sizes="(max-width: 820px) 100vw, 390px"
                    />
                    <span className="portal-card-tag">{card.tag}</span>
                  </div>
                  <div className="portal-card-body">
                    <h3 className="portal-card-title">{card.title[locale]}</h3>
                    <p className="portal-card-desc">{card.desc[locale]}</p>
                    <span className="portal-card-cta">
                      {h.exploreBtn}
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Balanced 2-Column Spotlight: Live Wearable Status + Philosophy */}
        <section className="section">
          <div className="container">
            <div className="home-spotlight-grid">
              {/* Wearable Live Card */}
              <div className="spotlight-card gold-accent">
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
                    <span className="kicker" style={{ marginBottom: 0 }}>
                      {h.deviceCardKicker}
                    </span>
                    <Watch size={18} style={{ color: "var(--gold)" }} />
                  </div>

                  {activeDevice ? (
                    <>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginTop: "0.85rem" }}>
                        <h3 style={{ fontSize: "1.45rem", fontWeight: 700 }}>
                          {activeDevice.name}
                        </h3>
                        <span className="wearable-status-badge">
                          <CheckCircle2 size={12} />
                          Demo
                        </span>
                      </div>

                      <div className="device-mini-kpis" style={{ marginTop: "1.1rem" }}>
                        <div>
                          <span>Score</span>
                          <strong>{activeDevice.score}</strong>
                        </div>
                        <div>
                          <span>{activeDevice.extraLabel[locale]}</span>
                          <strong>{activeDevice.extraValue}</strong>
                        </div>
                        <div>
                          <span>Resting HR</span>
                          <strong>{activeDevice.restingHr}</strong>
                        </div>
                      </div>

                      <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginTop: "0.95rem", lineHeight: 1.7 }}>
                        {activeDevice.aiInsight[locale]}
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 style={{ fontSize: "1.45rem", fontWeight: 600, marginTop: "0.85rem" }}>
                        {h.deviceUnpairedTitle}
                      </h3>
                      <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", marginTop: "0.65rem", lineHeight: 1.75 }}>
                        {h.deviceUnpairedDesc}
                      </p>
                    </>
                  )}
                </div>

                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
                  <Link
                    href={activeDevice ? `/devices/${activeDevice.id}` : "/devices"}
                    id="home-device-cta"
                    className="btn-primary"
                  >
                    {activeDevice ? h.deviceInspect : h.deviceOpenHub}
                    <ArrowRight size={15} />
                  </Link>
                  {activeDevice && (
                    <Link href="/devices" className="btn-secondary">
                      {h.deviceOpenHub}
                    </Link>
                  )}
                </div>
              </div>

              {/* Clean Brand Philosophy Card */}
              <div className="spotlight-card">
                <div>
                  <span className="kicker">{v.kicker}</span>
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 600, lineHeight: 1.32 }}>
                    {v.title}
                  </h3>
                  <blockquote className="vision-quote" style={{ margin: "1.15rem 0", fontSize: "1.05rem" }}>
                    {v.quote}
                  </blockquote>
                  <div className="pillars-summary" style={{ marginTop: "1rem", gap: "0.85rem" }}>
                    {v.pillars.map((item) => (
                      <div key={item.title} className="pillar-mini" style={{ paddingTop: "0.65rem" }}>
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: "1.5rem" }}>
                  <Link href="/method" className="btn-secondary">
                    {h.philosophyBtn}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Compact Priority Access CTA Banner */}
        <section className="section" style={{ paddingTop: "0.5rem" }}>
          <div className="container">
            <div className="cta-banner">
              <div className="cta-banner-bg" aria-hidden="true">
                <Image
                  src="/images/retreat-suite.webp"
                  alt="Five-star twilight sleep retreat suite"
                  fill
                  loading="eager"
                  sizes="100vw"
                />
              </div>
              <div className="cta-banner-content">
                <span className="kicker">{cta.kicker}</span>
                <h2 className="section-title">{cta.title}</h2>
                <p className="section-lead">{cta.body}</p>
                <div className="hero-actions">
                  <button
                    id="cta-reserve-btn"
                    type="button"
                    className="btn-primary"
                    onClick={() => openReserve()}
                  >
                    {cta.reserveBtn}
                    <ArrowRight size={16} />
                  </button>
                  <button
                    id="cta-sponsor-btn"
                    type="button"
                    className="btn-secondary"
                    onClick={openSponsor}
                  >
                    <Handshake size={16} />
                    {cta.sponsorBtn}
                  </button>
                </div>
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
