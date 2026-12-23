"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import { SLEEP_DISCIPLINES } from "@/data/sleepMethod";

interface MethodSectionProps {
  locale: Locale;
}

export default function MethodSection({ locale }: MethodSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const t = COPY[locale].method;
  const current = SLEEP_DISCIPLINES[selectedIndex];

  const getInteractiveLink = (num: string) => {
    if (num === "08") {
      return {
        href: "/nutrition",
        label: {
          th: "เปิดคู่มือโภชนาการและเครื่องคำนวณเวลากิน-ดื่ม",
          en: "Open Interactive Sleep Nutrition & Cutoff Calculator",
          zh: "打开互动睡眠营养与饮食时间计算器",
        }[locale],
      };
    }
    if (num === "02" || num === "10") {
      return {
        href: "/sleep-lab",
        label: {
          th: "ทดลองใน SON Sleep Lab (เชื่อม Smartwatch Mockup & ฝึกหายใจ)",
          en: "Try in SON Sleep Lab (Smartwatch Demo & Breathing Studio)",
          zh: "前往 SON 睡眠实验室体验（手表模拟连接与呼吸训练）",
        }[locale],
      };
    }
    return null;
  };

  const interactiveCta = getInteractiveLink(current.number);

  return (
    <section id="method" className="section" aria-labelledby="method-heading">
      <div className="container">
        <span className="kicker">{t.kicker}</span>
        <h2 id="method-heading" className="section-title">
          {t.title}
        </h2>
        <p className="section-lead">{t.lead}</p>

        {/* Mobile / Tablet instant pill switcher placed right above the detail card */}
        <div
          className="method-mobile-pills"
          role="tablist"
          aria-label="10 Sleep Disciplines mobile switcher"
        >
          {SLEEP_DISCIPLINES.map((item, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={item.number}
                id={`method-pill-mobile-${item.number}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`method-pill-btn ${isActive ? "active" : ""}`}
                onClick={() => setSelectedIndex(idx)}
              >
                <strong>{item.number}</strong>
                <span>{item.enTitle}</span>
              </button>
            );
          })}
        </div>

        <div className="method-layout">
          {/* Desktop vertical editorial list */}
          <div className="method-list" role="tablist" aria-label="10 Sleep Disciplines">
            {SLEEP_DISCIPLINES.map((item, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={item.number}
                  id={`method-pillar-${item.number}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`method-item ${isActive ? "active" : ""}`}
                  onClick={() => setSelectedIndex(idx)}
                >
                  <span className="method-num">{item.number}</span>
                  <div>
                    <div className="method-item-title">
                      {item.enTitle}{" "}
                      {locale !== "en" && (
                        <span style={{ color: "var(--text-secondary)", fontWeight: 300 }}>
                          — {item.title[locale]}
                        </span>
                      )}
                    </div>
                    <div className="method-item-sub">{item.summary[locale]}</div>
                  </div>
                  <ChevronRight
                    size={18}
                    style={{
                      color: isActive ? "var(--gold)" : "var(--text-muted)",
                      transition: "transform 0.2s ease",
                      transform: isActive ? "translateX(3px)" : "none",
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div className="method-detail-panel" role="tabpanel">
            <div className="method-detail-photo">
              <Image
                src={current.image}
                alt={current.title[locale]}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </div>
            <div className="method-detail-body">
              <div className="method-detail-num">
                {t.disciplineLabel} {current.number} · {current.enTitle}
              </div>
              <h3 className="method-detail-title">{current.title[locale]}</h3>
              <p className="method-detail-desc">{current.description[locale]}</p>

              <div className="method-tags">
                {current.tags[locale].map((tag) => (
                  <span key={tag} className="method-tag">
                    {tag}
                  </span>
                ))}
              </div>

              {interactiveCta && (
                <div style={{ marginTop: "1rem" }}>
                  <Link href={interactiveCta.href} className="btn-ghost">
                    {interactiveCta.label}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              )}

              <p className="disclaimer-note">{t.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
