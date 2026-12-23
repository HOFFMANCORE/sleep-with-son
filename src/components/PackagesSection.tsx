"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import { FLAGSHIP_PASSES, FULL_PROGRAM_TIERS } from "@/data/packages";

interface PackagesSectionProps {
  locale: Locale;
  onOpenReserve: (packageName?: string) => void;
}

export default function PackagesSection({
  locale,
  onOpenReserve,
}: PackagesSectionProps) {
  const [showAllTiers, setShowAllTiers] = useState(false);
  const t = COPY[locale].packages;

  return (
    <section
      id="packages"
      className="section section-surface"
      aria-labelledby="packages-heading"
    >
      <div className="container">
        <span className="kicker">{t.kicker}</span>
        <h2 id="packages-heading" className="section-title">
          {t.title}
        </h2>
        <p className="section-lead">{t.lead}</p>

        <div className="flagship-passes">
          {FLAGSHIP_PASSES.map((pass) => (
            <article
              key={pass.id}
              className={`pass-card ${pass.featured ? "featured" : ""}`}
            >
              <div>
                <div className="pass-savings">
                  {pass.savings ? pass.savings[locale] : "INDEPENDENT SESSION"}
                </div>
                <h3 className="pass-name">{pass.sessions[locale]}</h3>
                <div className="pass-price">{pass.price}</div>
                <div className="pass-per">{pass.perSession[locale]}</div>

                <ul className="pass-features">
                  {pass.features[locale].map((feat) => (
                    <li key={feat}>
                      <Check
                        size={16}
                        style={{
                          color: "var(--gold)",
                          flexShrink: 0,
                          marginTop: "0.2rem",
                        }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                id={`reserve-${pass.id}`}
                type="button"
                className={pass.featured ? "btn-primary" : "btn-secondary"}
                style={{ width: "100%" }}
                onClick={() =>
                  onOpenReserve(`${pass.sessions[locale]} (${pass.price})`)
                }
              >
                {t.reserveBtn}
              </button>
            </article>
          ))}
        </div>

        <div className="tier-table-wrap">
          <div className="tier-table-header">
            <div>
              <h3
                className="font-thai-serif"
                style={{ fontSize: "1.25rem", fontWeight: 500 }}
              >
                {t.allTiersTitle}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                {t.allTiersSub}
              </p>
            </div>
            <button
              id="toggle-all-tiers-btn"
              type="button"
              className="btn-secondary"
              style={{ padding: "0.6rem 1.25rem", fontSize: "0.85rem" }}
              aria-expanded={showAllTiers}
              onClick={() => setShowAllTiers((prev) => !prev)}
            >
              {showAllTiers ? t.toggleHide : t.toggleShow}
              {showAllTiers ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {showAllTiers && (
            <table className="tier-table">
              <thead>
                <tr>
                  <th>{t.colProgram}</th>
                  <th>{t.colCapacity}</th>
                  <th>{t.colPrice}</th>
                  <th>{t.colAction}</th>
                </tr>
              </thead>
              <tbody>
                {FULL_PROGRAM_TIERS.map((tier) => (
                  <tr key={tier.id}>
                    <td>
                      <div style={{ fontWeight: 500, color: "var(--text-primary)" }}>
                        {tier.name}
                      </div>
                      <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                        {tier.desc[locale]}
                      </div>
                    </td>
                    <td style={{ color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                      {tier.capacity[locale]}
                    </td>
                    <td
                      className="font-display"
                      style={{
                        color: "var(--gold-light)",
                        fontSize: "1.12rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {tier.price[locale]}
                    </td>
                    <td>
                      <button
                        id={`tier-inquire-${tier.id}`}
                        type="button"
                        className="btn-ghost"
                        onClick={() =>
                          onOpenReserve(`${tier.name} (${tier.price[locale]})`)
                        }
                      >
                        {t.inquireBtn}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <p className="disclaimer-note">{t.pricingNote}</p>
      </div>
    </section>
  );
}
