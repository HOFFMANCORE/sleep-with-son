"use client";

import Image from "next/image";
import { ArrowRight, Wind } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";

interface HeroSectionProps {
  locale: Locale;
  onOpenReserve: (packageName?: string) => void;
}

export default function HeroSection({
  locale,
  onOpenReserve,
}: HeroSectionProps) {
  const h = COPY[locale].hero;
  const v = COPY[locale].vision;

  return (
    <>
      <section id="top" className="hero">
        <div className="hero-backdrop" aria-hidden="true">
          <Image
            src="/images/hero-sanctuary.webp"
            alt="Five-star nocturnal sleep sanctuary ballroom"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className="container hero-grid">
          <div>
            <span className="kicker">{h.kicker}</span>
            <h1 className="hero-title-en">
              <span className="w-thin">SLEEP </span>
              <strong>WITH SON</strong>
            </h1>
            <p className="hero-title-th">
              {locale === "zh" ? (
                <>
                  <span className="w-thin">与</span>
                  <strong>SON</strong>
                  <span className="w-thin">一起好好睡</span>
                </>
              ) : (
                <>
                  <span className="w-thin">มานอนกับ</span>
                  <strong>พี่สน</strong>
                </>
              )}
            </p>
            <p className="hero-motto">{h.motto}</p>
            <p className="hero-copy">{h.description}</p>

            <div className="hero-actions">
              <button
                id="hero-reserve-btn"
                type="button"
                className="btn-primary"
                onClick={() => onOpenReserve()}
              >
                {h.primaryCta}
                <ArrowRight size={16} />
              </button>
              <a
                id="hero-breathing-link"
                href="#sleep-ai"
                className="btn-secondary"
              >
                <Wind size={16} />
                {h.secondaryCta}
              </a>
            </div>

            <div className="hero-metrics">
              <div>
                <div className="metric-value">{h.metric1Val}</div>
                <div className="metric-label">{h.metric1Label}</div>
              </div>
              <div>
                <div className="metric-value">{h.metric2Val}</div>
                <div className="metric-label">{h.metric2Label}</div>
              </div>
              <div>
                <div className="metric-value">{h.metric3Val}</div>
                <div className="metric-label">{h.metric3Label}</div>
              </div>
            </div>
          </div>

          <div className="hero-portrait-col">
            <div className="hero-portrait-frame">
              <Image
                src="/images/son-portrait.webp"
                alt="Son Yuke Songpaisan — Celebrity Wellness & Sleep Coach"
                fill
                priority
                sizes="(max-width: 820px) 100vw, 440px"
              />
              <div className="hero-portrait-caption">
                <div>
                  <div className="portrait-name">
                    <span className="w-light">Son Yuke </span>
                    <strong>Songpaisan</strong>
                  </div>
                  <div className="portrait-role">{h.portraitRole}</div>
                </div>
                <a
                  href="https://www.instagram.com/sonyuke/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portrait-handle"
                >
                  @sonyuke
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface" aria-labelledby="vision-heading">
        <div className="container vision-grid">
          <div className="vision-image-stack">
            <div className="editorial-photo" style={{ aspectRatio: "4 / 5" }}>
              <Image
                src="/images/sound-healing.webp"
                alt="Antique Tibetan singing bowls and warm beeswax candles"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 50vw, 280px"
              />
            </div>
            <div
              className="editorial-photo vision-photo-offset"
              style={{ aspectRatio: "4 / 5" }}
            >
              <Image
                src="/images/aroma-ritual.webp"
                alt="Essential sleep oil, dried lavender, and warm chamomile tea"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 50vw, 280px"
              />
            </div>
          </div>

          <div>
            <span className="kicker">{v.kicker}</span>
            <h2 id="vision-heading" className="section-title">
              {v.title}
            </h2>
            <blockquote className="vision-quote">{v.quote}</blockquote>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.82 }}>
              {v.body}
            </p>

            <div className="pillars-summary">
              {v.pillars.map((item) => (
                <div key={item.title} className="pillar-mini">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
