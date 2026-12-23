"use client";

import Image from "next/image";
import { MapPin, Sparkles } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import { EVENT_SCHEDULE } from "@/data/sleepMethod";

interface ExperienceSectionProps {
  locale: Locale;
}

export default function ExperienceSection({ locale }: ExperienceSectionProps) {
  const t = COPY[locale].experience;

  return (
    <section
      id="experience"
      className="section section-surface"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <span className="kicker">{t.kicker}</span>
        <h2 id="experience-heading" className="section-title">
          {t.title}
        </h2>
        <p className="section-lead">{t.lead}</p>

        <div className="experience-grid">
          <div className="experience-visual-col">
            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-sound-bath.webp"
                alt="Son Yuke playing a hand-hammered Tibetan singing bowl by warm candlelight"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                fontSize: "0.86rem",
                color: "var(--gold)",
              }}
            >
              <MapPin size={16} />
              <span>{t.venueTag}</span>
            </div>

            <div className="climax-callout">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.45rem",
                  color: "var(--gold)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                <Sparkles size={14} />
                <span>SIGNATURE MOMENT</span>
              </div>
              <h3>{t.climaxTitle}</h3>
              <p>{t.climaxBody}</p>
            </div>
          </div>

          <div className="timeline">
            {EVENT_SCHEDULE.map((slot) => (
              <div
                key={slot.time}
                className={`timeline-row ${slot.highlight ? "highlight" : ""}`}
              >
                <div className="timeline-time">{slot.time}</div>
                <div>
                  <div className="timeline-title">{slot.title[locale]}</div>
                  <div className="timeline-note">{slot.note[locale]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
