"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Handshake, Headphones } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { COPY, type Locale } from "@/data/translations";
import {
  CONTENT_EPISODES,
  FLAGSHIP_PASSES,
  FULL_PROGRAM_TIERS,
  SON_PRODUCTS,
} from "@/data/packages";
import Navbar from "./Navbar";
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";

type PackageTab = "passes" | "tiers" | "collection";

const TAB_LABELS: Record<Locale, { passes: string; tiers: string; collection: string }> = {
  th: {
    passes: "แพ็กเกจหลัก (3 รุ่น)",
    tiers: "เทียบครบ 8 ระดับ",
    collection: "ผลิตภัณฑ์ & คอนเทนต์",
  },
  en: {
    passes: "Flagship Passes (3)",
    tiers: "All 8 Program Tiers",
    collection: "Products & Content",
  },
  zh: {
    passes: "旗舰套餐 (3 款)",
    tiers: "全部 8 级行程",
    collection: "睡眠好物与内容",
  },
};

export default function PackagesPageClient() {
  const { locale } = useLocale();
  const p = COPY[locale].packages;
  const col = COPY[locale].collection;
  const tabs = TAB_LABELS[locale];

  const [activeTab, setActiveTab] = useState<PackageTab>("passes");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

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
          th: "แพ็กเกจ & สินค้า",
          en: "Packages & Collection",
          zh: "尊享套餐与好物",
        }}
      />

      <main className="subpage-main">
        <section className="subpage-hero compact">
          <div className="container">
            <span className="kicker">{p.kicker}</span>
            <h1 className="section-title">{p.title}</h1>
            <p className="section-lead">{p.lead}</p>

            {/* Modular Tabs so users never face a cluttered mile-long page */}
            <div className="mode-pill-row" role="tablist" style={{ marginTop: "1.5rem", marginBottom: 0 }}>
              <button
                id="pkg-tab-passes"
                type="button"
                role="tab"
                aria-selected={activeTab === "passes"}
                className={`mode-pill ${activeTab === "passes" ? "active" : ""}`}
                onClick={() => setActiveTab("passes")}
              >
                {tabs.passes}
              </button>
              <button
                id="pkg-tab-tiers"
                type="button"
                role="tab"
                aria-selected={activeTab === "tiers"}
                className={`mode-pill ${activeTab === "tiers" ? "active" : ""}`}
                onClick={() => setActiveTab("tiers")}
              >
                {tabs.tiers}
              </button>
              <button
                id="pkg-tab-collection"
                type="button"
                role="tab"
                aria-selected={activeTab === "collection"}
                className={`mode-pill ${activeTab === "collection" ? "active" : ""}`}
                onClick={() => setActiveTab("collection")}
              >
                {tabs.collection}
              </button>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            {activeTab === "passes" && (
              <>
                <div className="flagship-passes" style={{ marginTop: 0 }}>
                  {FLAGSHIP_PASSES.map((pass) => (
                    <article
                      key={pass.id}
                      className={`pass-card ${pass.featured ? "featured" : ""}`}
                    >
                      <div>
                        {pass.savings && (
                          <div className="pass-savings">{pass.savings[locale]}</div>
                        )}
                        <h2 className="pass-name">{pass.sessions[locale]}</h2>
                        <div className="pass-price">{pass.price}</div>
                        <div className="pass-per">{pass.perSession[locale]}</div>

                        <ul className="pass-features">
                          {pass.features[locale].map((feat) => (
                            <li key={feat}>
                              <Check
                                size={15}
                                style={{ color: "var(--gold)", flexShrink: 0, marginTop: "0.2rem" }}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        id={`pkg-reserve-${pass.id}`}
                        type="button"
                        className={pass.featured ? "btn-primary" : "btn-secondary"}
                        style={{ width: "100%" }}
                        onClick={() =>
                          openReserve(`${pass.sessions[locale]} (${pass.price})`)
                        }
                      >
                        {p.reserveBtn}
                      </button>
                    </article>
                  ))}
                </div>
                <p className="disclaimer-note" style={{ marginTop: "1.25rem" }}>
                  {p.pricingNote}
                </p>
              </>
            )}

            {activeTab === "tiers" && (
              <div className="tier-table-wrap" style={{ marginTop: 0 }}>
                <div className="tier-table-header">
                  <div>
                    <h2 style={{ fontSize: "1.25rem", fontWeight: 600 }}>
                      {p.allTiersTitle}
                    </h2>
                    <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                      {p.allTiersSub}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ fontSize: "0.82rem", padding: "0.55rem 1rem" }}
                    onClick={openSponsor}
                  >
                    <Handshake size={15} />
                    Corporate / Sponsor
                  </button>
                </div>

                <table className="tier-table">
                  <thead>
                    <tr>
                      <th>{p.colProgram}</th>
                      <th>{p.colCapacity}</th>
                      <th>{p.colPrice}</th>
                      <th>{p.colAction}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FULL_PROGRAM_TIERS.map((tier) => (
                      <tr key={tier.id}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{tier.name}</div>
                          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                            {tier.desc[locale]}
                          </div>
                        </td>
                        <td style={{ color: "var(--text-secondary)" }}>
                          {tier.capacity[locale]}
                        </td>
                        <td style={{ color: "var(--gold-light)", fontWeight: 600 }}>
                          {tier.price[locale]}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn-ghost"
                            onClick={() => openReserve(`${tier.name} (${tier.price[locale]})`)}
                          >
                            {p.inquireBtn}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="tier-mobile-list">
                  {FULL_PROGRAM_TIERS.map((tier) => (
                    <div key={tier.id} className="tier-mobile-card">
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "0.75rem" }}>
                        <strong style={{ fontSize: "0.95rem" }}>{tier.name}</strong>
                        <strong style={{ color: "var(--gold-light)", whiteSpace: "nowrap" }}>
                          {tier.price[locale]}
                        </strong>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {tier.capacity[locale]} · {tier.desc[locale]}
                      </div>
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ width: "fit-content", marginTop: "0.2rem" }}
                        onClick={() => openReserve(`${tier.name} (${tier.price[locale]})`)}
                      >
                        {p.inquireBtn}
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "collection" && (
              <>
                <div className="collection-hero" style={{ marginTop: 0 }}>
                  <div className="editorial-photo" style={{ aspectRatio: "16 / 10" }}>
                    <Image
                      src="/images/sleep-collection.webp"
                      alt="SON Sleep Collection essentials"
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 620px"
                    />
                  </div>
                  <div>
                    <span className="kicker">{col.comingSoon}</span>
                    <h2 className="section-title" style={{ fontSize: "clamp(1.45rem, 2.6vw, 2.15rem)" }}>
                      {col.title}
                    </h2>
                    <p className="section-lead">{col.lead}</p>
                    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.35rem" }}>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => openReserve("SON Sleep Collection Waitlist")}
                      >
                        {col.waitlistBtn}
                        <ArrowRight size={15} />
                      </button>
                      <Link href="/nutrition" className="btn-secondary">
                        {COPY[locale].nav.nutrition}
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

                <div className="hairline-divider" style={{ margin: "3rem 0" }} />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <span className="kicker">{col.contentKicker}</span>
                    <h3 style={{ fontSize: "1.45rem", fontWeight: 600 }}>{col.contentTitle}</h3>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "var(--gold)", fontSize: "0.84rem" }}>
                    <Headphones size={15} />
                    <span>TikTok · IG · YouTube · Audio</span>
                  </div>
                </div>

                <div className="content-episodes">
                  {CONTENT_EPISODES[locale].map((ep, idx) => (
                    <div key={ep} className="episode-row">
                      <span className="episode-num">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="episode-title">{ep}</span>
                    </div>
                  ))}
                </div>

                <p className="disclaimer-note">{col.contentNote}</p>
              </>
            )}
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
