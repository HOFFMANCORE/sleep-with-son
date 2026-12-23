"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Utensils, Watch, Wind } from "lucide-react";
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

            {/* Sharp Punchy Keyword Display */}
            <div className="hero-keywords" aria-label="Brand keywords">
              <span>{h.keywords[0]}</span>
              <span className="hero-keyword-sep" aria-hidden="true">
                /
              </span>
              <strong>{h.keywords[1]}</strong>
              <span className="hero-keyword-sep" aria-hidden="true">
                /
              </span>
              <span>{h.keywords[2]}</span>
            </div>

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
              <Link
                id="hero-sleeplab-link"
                href="/sleep-lab"
                className="btn-secondary"
              >
                <Wind size={16} />
                {h.secondaryCta}
              </Link>
            </div>

            {/* Direct interactive feature entries */}
            <div className="hero-feature-shortcuts">
              <Link href="/sleep-lab" className="hero-shortcut-link" id="hero-shortcut-lab">
                <Watch size={15} style={{ color: "var(--gold)", flexShrink: 0 }} />
                <span>{h.shortcutLab}</span>
              </Link>
              <Link href="/nutrition" className="hero-shortcut-link" id="hero-shortcut-nutrition">
                <Utensils size={15} style={{ color: "var(--gold)", flexShrink: 0 }} />
                <span>{h.shortcutNutrition}</span>
              </Link>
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

          {/* Frameless Dimensional Transparent Cutout Stage */}
          <div className="hero-portrait-col">
            <div className="hero-cutout-stage">
              <div className="hero-cutout-glow" aria-hidden="true" />
              <div className="hero-cutout-halo-ring" aria-hidden="true" />
              <div className="hero-watermark" aria-hidden="true">
                <span className="hero-watermark-top">SLEEP</span>
                <span className="hero-watermark-bottom">SON</span>
              </div>

              <Image
                src="/images/son-hero-cutout.webp"
                alt="Son Yuke Songpaisan — Celebrity Wellness & Sleep Coach"
                width={642}
                height={1080}
                className="hero-cutout-figure"
                priority
              />

              <div className="hero-cutout-floor" aria-hidden="true" />
              <div className="hero-cutout-signature">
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
                src="/images/son-sleep-yoga.webp"
                alt="Son Yuke demonstrating gentle bedtime stretching and sleep yoga"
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
                src="/images/son-tea-ritual.webp"
                alt="Son Yuke enjoying warm chamomile herbal tea before sleep"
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
