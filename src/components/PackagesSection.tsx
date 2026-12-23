"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronUp } from "lucide-react";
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
                  {pass.savings ? pass.savings[locale] : "SIGNATURE SESSION"}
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
              <h3 style={{ fontSize: "1.18rem", fontWeight: 600 }}>
                {t.allTiersTitle}
              </h3>
              <p
                style={{
                  fontSize: "0.84rem",
                  fontWeight: 300,
                  color: "var(--text-muted)",
                  marginTop: "0.2rem",
                }}
              >
                {t.allTiersSub}
              </p>
            </div>
            <button
              id="toggle-all-tiers-btn"
              type="button"
              className="btn-secondary"
              style={{ padding: "0.58rem 1.15rem", fontSize: "0.84rem" }}
              aria-expanded={showAllTiers}
              onClick={() => setShowAllTiers((prev) => !prev)}
            >
              {showAllTiers ? t.toggleHide : t.toggleShow}
              {showAllTiers ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {showAllTiers && (
            <>
              {/* Desktop architectural table */}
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
                        <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                          {tier.name}
                        </div>
                        <div
                          style={{
                            fontSize: "0.82rem",
                            fontWeight: 300,
                            color: "var(--text-muted)",
                            marginTop: "0.18rem",
                          }}
                        >
                          {tier.desc[locale]}
                        </div>
                      </td>
                      <td style={{ color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                        {tier.capacity[locale]}
                      </td>
                      <td
                        style={{
                          color: "var(--gold-light)",
                          fontWeight: 700,
                          fontSize: "1.02rem",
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

              {/* Dedicated mobile card stack (zero horizontal table clipping) */}
              <div className="tier-mobile-list">
                {FULL_PROGRAM_TIERS.map((tier) => (
                  <div key={tier.id} className="tier-mobile-card">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "0.75rem",
                      }}
                    >
                      <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "0.96rem" }}>
                        {tier.name}
                      </span>
                      <span style={{ color: "var(--gold-light)", fontWeight: 700, fontSize: "0.96rem", whiteSpace: "nowrap" }}>
                        {tier.price[locale]}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
                      {tier.desc[locale]}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "0.35rem",
                      }}
                    >
                      <span style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
                        {tier.capacity[locale]}
                      </span>
                      <button
                        id={`tier-mobile-inquire-${tier.id}`}
                        type="button"
                        className="btn-ghost"
                        style={{ fontSize: "0.82rem" }}
                        onClick={() =>
                          onOpenReserve(`${tier.name} (${tier.price[locale]})`)
                        }
                      >
                        {t.inquireBtn}
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="disclaimer-note">{t.pricingNote}</p>
      </div>
    </section>
  );
}
