"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Handshake } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import MethodSection from "./MethodSection";
import ExperienceSection from "./ExperienceSection";
import SleepAiSection from "./SleepAiSection";
import PackagesSection from "./PackagesSection";
import ProductsContentSection from "./ProductsContentSection";
import ReserveModal from "./ReserveModal";
import Footer from "./Footer";

export default function HomePageClient() {
  const [locale, setLocale] = useState<Locale>("th");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(
    undefined
  );

  const openReserve = (packageName?: string) => {
    setModalMode("member");
    setSelectedPackage(packageName);
    setModalOpen(true);
  };

  const openSponsor = () => {
    setModalMode("sponsor");
    setSelectedPackage(undefined);
    setModalOpen(true);
  };

  const cta = COPY[locale].cta;

  return (
    <>
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        onOpenReserve={openReserve}
      />

      <main>
        <HeroSection locale={locale} onOpenReserve={openReserve} />
        <MethodSection locale={locale} />
        <ExperienceSection locale={locale} />
        <SleepAiSection locale={locale} onOpenReserve={openReserve} />
        <PackagesSection locale={locale} onOpenReserve={openReserve} />
        <ProductsContentSection locale={locale} onOpenReserve={openReserve} />

        {/* Final Priority Access CTA Banner */}
        <section className="section" style={{ paddingTop: "1.5rem" }}>
          <div className="container">
            <div className="cta-banner">
              <div className="cta-banner-bg" aria-hidden="true">
                <Image
                  src="/images/retreat-suite.webp"
                  alt="Five-star twilight sleep retreat suite"
                  fill
                  loading="eager"
                  sizes="100vw"
                />
              </div>
              <div className="cta-banner-content">
                <span className="kicker">{cta.kicker}</span>
                <h2 className="section-title">{cta.title}</h2>
                <p className="section-lead">{cta.body}</p>
                <div className="hero-actions">
                  <button
                    id="cta-reserve-btn"
                    type="button"
                    className="btn-primary"
                    onClick={() => openReserve()}
                  >
                    {cta.reserveBtn}
                    <ArrowRight size={16} />
                  </button>
                  <button
                    id="cta-sponsor-btn"
                    type="button"
                    className="btn-secondary"
                    onClick={openSponsor}
                  >
                    <Handshake size={16} />
                    {cta.sponsorBtn}
                  </button>
                </div>
              </div>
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
