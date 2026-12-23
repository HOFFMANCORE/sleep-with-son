"use client";

import Image from "next/image";
import { ArrowRight, Headphones } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import { CONTENT_EPISODES, SON_PRODUCTS } from "@/data/packages";

interface ProductsContentSectionProps {
  locale: Locale;
  onOpenReserve: (packageName?: string) => void;
}

export default function ProductsContentSection({
  locale,
  onOpenReserve,
}: ProductsContentSectionProps) {
  const t = COPY[locale].collection;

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
            <button
              id="collection-waitlist-btn"
              type="button"
              className="btn-secondary"
              style={{ marginTop: "1.75rem" }}
              onClick={() => onOpenReserve("SON Sleep Collection Waitlist")}
            >
              {t.waitlistBtn}
              <ArrowRight size={16} />
            </button>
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

          <div className="content-episodes">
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
    </section>
  );
}
