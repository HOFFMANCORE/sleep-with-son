"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headphones, Utensils } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import { CONTENT_EPISODES, SON_PRODUCTS } from "@/data/packages";

interface ProductsContentSectionProps {
  locale: Locale;
  onOpenReserve: (packageName?: string) => void;
}

const NUTRITION_CTA_COPY: Record<Locale, { title: string; btn: string }> = {
  th: {
    title: "อยากรู้ว่าคืนนี้ควรกิน-ดื่มอะไร และควรหยุดกาแฟกี่โมง?",
    btn: "เปิดคู่มือโภชนาการการนอน (Interactive)",
  },
  en: {
    title: "Curious what to eat, sip, or stop drinking before bed tonight?",
    btn: "Open Interactive Sleep Nutrition Guide",
  },
  zh: {
    title: "想知道今晚睡前该吃什么、几点停止喝咖啡吗？",
    btn: "打开互动睡眠营养指南",
  },
};

export default function ProductsContentSection({
  locale,
  onOpenReserve,
}: ProductsContentSectionProps) {
  const t = COPY[locale].collection;
  const nut = NUTRITION_CTA_COPY[locale];

  return (
    <section
      id="collection"
      className="section"
      aria-labelledby="collection-heading"
    >
      <div className="container">
        <span className="kicker">{t.kicker}</span>
        <h2 id="collection-heading" className="section-title">
          {t.title}
        </h2>

        <div className="collection-hero">
          <div className="editorial-photo" style={{ aspectRatio: "16 / 9" }}>
            <Image
              src="/images/sleep-collection.webp"
              alt="SON Sleep Collection flatlay — amber mist, essential oil, silk eye mask, herbal tea caddy, and linen"
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 660px"
            />
          </div>
          <div>
            <div
              style={{
                fontSize: "0.78rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "0.75rem",
              }}
            >
              {t.comingSoon}
            </div>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.85 }}>
              {t.lead}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.6rem" }}>
              <button
                id="collection-waitlist-btn"
                type="button"
                className="btn-secondary"
                onClick={() => onOpenReserve("SON Sleep Collection Waitlist")}
              >
                {t.waitlistBtn}
                <ArrowRight size={16} />
              </button>
              <Link
                href="/nutrition"
                id="collection-nutrition-link"
                className="btn-primary"
              >
                <Utensils size={15} />
                {nut.btn}
              </Link>
            </div>
          </div>
        </div>

        <div className="product-grid">
          {SON_PRODUCTS.map((item) => (
            <div key={item.enName} className="product-item">
              <div className="product-item-en">{item.enName}</div>
              <div className="product-item-th">{item.desc[locale]}</div>
            </div>
          ))}
        </div>

        <p className="disclaimer-note">{t.contentNote}</p>

        <div
          className="hairline-divider"
          style={{ margin: "4.5rem 0 4rem" }}
        />

        <div>
          <span className="kicker">{t.contentKicker}</span>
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
              <h3
                className="font-thai-serif"
                style={{
                  fontSize: "clamp(1.6rem, 2.8vw, 2.3rem)",
                  fontWeight: 500,
                }}
              >
                {t.contentTitle}
              </h3>
              <p className="section-lead" style={{ marginTop: "0.65rem" }}>
                {t.contentLead}
              </p>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "var(--gold)",
                fontSize: "0.85rem",
              }}
            >
              <Headphones size={16} />
              <span>TikTok · IG · YouTube · Audio</span>
            </div>
          </div>

          <div className="content-feature-grid">
            <div style={{ display: "grid", gap: "1rem" }}>
              <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
                <Image
                  src="/images/son-breathwork.webp"
                  alt="Son Yuke guiding evening relaxation and bedtime meditation series"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 440px"
                />
              </div>
              <div
                style={{
                  padding: "1.15rem 1.25rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-gold)",
                  background: "var(--bg-warm)",
                }}
              >
                <div style={{ fontSize: "0.9rem", color: "var(--text-primary)", fontWeight: 500 }}>
                  {nut.title}
                </div>
                <Link
                  href="/nutrition"
                  className="btn-ghost"
                  style={{ marginTop: "0.5rem" }}
                >
                  {nut.btn}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="content-episodes" style={{ marginTop: 0, paddingTop: 0, borderTop: "none" }}>
              {CONTENT_EPISODES[locale].map((ep, index) => (
                <div key={ep} className="episode-row">
                  <span className="episode-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="episode-title">{ep}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
