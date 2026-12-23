"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { COPY, type Locale } from "@/data/translations";
import {
  SLEEP_DISCIPLINES,
  type DisciplineCategory,
} from "@/data/sleepMethod";
import Navbar from "./Navbar";
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";

type FilterCat = "all" | DisciplineCategory;

const METHOD_PAGE_COPY: Record<
  Locale,
  {
    crumb: string;
    filterAll: string;
    filterBody: string;
    filterMind: string;
    filterTech: string;
    galleryHeading: string;
    nextEvent: string;
    nextLab: string;
  }
> = {
  th: {
    crumb: "10 ศาสตร์การนอน",
    filterAll: "ทั้งหมด (10)",
    filterBody: "ร่างกาย & โภชนาการ",
    filterMind: "จิตใจ & คลื่นเสียง",
    filterTech: "วิทยาศาสตร์ & เทคโนโลยี",
    galleryHeading: "ภาพรวมครบทั้ง 10 ศาสตร์ (แตะเพื่อดูรายละเอียด)",
    nextEvent: "ดูตารางอีเวนต์ 4 ชั่วโมง",
    nextLab: "ทดลองฝึกใน Sleep Lab",
  },
  en: {
    crumb: "10 Sleep Pillars",
    filterAll: "All (10)",
    filterBody: "Body & Nutrition",
    filterMind: "Mind & Sound",
    filterTech: "Science & Tech",
    galleryHeading: "All 10 Disciplines at a Glance (Tap to Inspect)",
    nextEvent: "Explore 4-Hour Event",
    nextLab: "Practice in Sleep Lab",
  },
  zh: {
    crumb: "十大睡眠体系",
    filterAll: "全部 (10)",
    filterBody: "身体与营养",
    filterMind: "心智与声浴",
    filterTech: "科学与科技",
    galleryHeading: "十大体系一览（点击查看详情）",
    nextEvent: "查看 4 小时盛会流程",
    nextLab: "前往睡眠实验室",
  },
};

export default function MethodPageClient() {
  const { locale } = useLocale();
  const t = COPY[locale].method;
  const c = METHOD_PAGE_COPY[locale];

  const [category, setCategory] = useState<FilterCat>("all");
  const [selectedNumber, setSelectedNumber] = useState("01");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const filtered =
    category === "all"
      ? SLEEP_DISCIPLINES
      : SLEEP_DISCIPLINES.filter((item) => item.category === category);

  const current =
    filtered.find((item) => item.number === selectedNumber) ?? filtered[0];

  const handleCategoryChange = (next: FilterCat) => {
    setCategory(next);
    const nextList =
      next === "all"
        ? SLEEP_DISCIPLINES
        : SLEEP_DISCIPLINES.filter((item) => item.category === next);
    if (nextList[0]) {
      setSelectedNumber(nextList[0].number);
    }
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
        currentLabel={{
          th: "10 ศาสตร์การนอน",
          en: "10 Sleep Pillars",
          zh: "十大睡眠体系",
        }}
      />

      <main className="subpage-main">
        <section className="subpage-hero compact">
          <div className="container">
            <span className="kicker">{t.kicker}</span>
            <h1 className="section-title">{t.title}</h1>
            <p className="section-lead">{t.lead}</p>

            {/* Category Filter Tabs */}
            <div className="mode-pill-row" style={{ marginTop: "1.45rem", marginBottom: 0 }}>
              {(
                [
                  { id: "all", label: c.filterAll },
                  { id: "body", label: c.filterBody },
                  { id: "mind", label: c.filterMind },
                  { id: "tech", label: c.filterTech },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  id={`method-cat-${tab.id}`}
                  type="button"
                  className={`mode-pill ${category === tab.id ? "active" : ""}`}
                  onClick={() => handleCategoryChange(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Split Spotlight */}
        <section className="section">
          <div className="container">
            {/* Mobile horizontal number switcher */}
            <div className="method-mobile-pills" role="tablist">
              {filtered.map((item) => {
                const active = item.number === current.number;
                return (
                  <button
                    key={item.number}
                    id={`method-mobile-${item.number}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`method-pill-btn ${active ? "active" : ""}`}
                    onClick={() => setSelectedNumber(item.number)}
                  >
                    <strong>{item.number}</strong>
                    <span>{item.enTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="method-layout" style={{ marginTop: "1rem" }}>
              {/* Desktop List */}
              <div className="method-list" role="tablist">
                {filtered.map((item) => {
                  const active = item.number === current.number;
                  return (
                    <button
                      key={item.number}
                      id={`method-item-${item.number}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`method-item ${active ? "active" : ""}`}
                      onClick={() => setSelectedNumber(item.number)}
                    >
                      <span className="method-num">{item.number}</span>
                      <div>
                        <div className="method-item-title">
                          {item.title[locale]}
                        </div>
                        <div className="method-item-sub">
                          {item.summary[locale]}
                        </div>
                      </div>
                      <ChevronRight
                        size={18}
                        style={{
                          color: active ? "var(--gold)" : "var(--text-muted)",
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Matched Editorial Photo + Crisp Detail */}
              <div className="method-detail-panel" role="tabpanel" id="method-active-panel">
                <div className="method-detail-photo">
                  <Image
                    src={current.image}
                    alt={`${current.enTitle} — ${current.title[locale]}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                  />
                </div>
                <div className="method-detail-body">
                  <div className="method-detail-num">
                    {t.disciplineLabel} {current.number} · {current.enTitle}
                  </div>
                  <h2 className="method-detail-title">{current.title[locale]}</h2>
                  <p className="method-detail-desc">{current.description[locale]}</p>

                  <div className="method-tags">
                    {current.tags[locale].map((tag) => (
                      <span key={tag} className="method-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {current.actionRoute && (
                    <div style={{ marginTop: "1.15rem" }}>
                      <Link
                        href={current.actionRoute.href}
                        className="btn-primary"
                        style={{ padding: "0.7rem 1.25rem", fontSize: "0.86rem" }}
                      >
                        {current.actionRoute.label[locale]}
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visual 10-Photo Editorial Contact Sheet so users see all 10 tailored Son Yuke images */}
        <section className="section section-surface">
          <div className="container">
            <h2 className="section-title" style={{ fontSize: "clamp(1.35rem, 2.5vw, 1.95rem)" }}>
              {c.galleryHeading}
            </h2>

            <div className="pillar-gallery-grid">
              {SLEEP_DISCIPLINES.map((item) => {
                const active = item.number === current.number;
                return (
                  <button
                    key={item.number}
                    type="button"
                    className={`pillar-thumb-card ${active ? "active" : ""}`}
                    onClick={() => {
                      setCategory("all");
                      setSelectedNumber(item.number);
                      window.scrollTo({ top: 140, behavior: "smooth" });
                    }}
                  >
                    <div className="pillar-thumb-img">
                      <Image
                        src={item.image}
                        alt={item.title[locale]}
                        fill
                        loading="eager"
                        sizes="(max-width: 820px) 50vw, 240px"
                      />
                      <span className="pillar-thumb-num">{item.number}</span>
                    </div>
                    <div className="pillar-thumb-body">
                      <div className="pillar-thumb-title">{item.title[locale]}</div>
                      <div className="pillar-thumb-sub">{item.enTitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="hub-bottom-links" style={{ marginTop: "2rem" }}>
              <Link href="/experience" className="btn-primary">
                {c.nextEvent}
                <ArrowRight size={15} />
              </Link>
              <Link href="/sleep-lab" className="btn-secondary">
                {c.nextLab}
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
