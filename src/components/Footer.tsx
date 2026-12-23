"use client";

import Link from "next/link";
import { COPY, type Locale } from "@/data/translations";

interface FooterProps {
  locale: Locale;
  onOpenSponsor: () => void;
}

export default function Footer({ locale, onOpenSponsor }: FooterProps) {
  const t = COPY[locale].footer;
  const nav = COPY[locale].nav;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand-mark">
              <span className="brand-mark-top">
                <strong>SON</strong> WELLNESS
              </span>
              <span className="brand-mark-sub">SLEEP WITH SON · มานอนกับพี่สน</span>
            </Link>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.92rem",
                marginTop: "1rem",
                maxWidth: "380px",
              }}
            >
              {t.tagline}
            </p>
          </div>

          <div>
            <div
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "1rem",
              }}
            >
              {t.explore}
            </div>
            <ul
              style={{
                listStyle: "none",
                display: "grid",
                gap: "0.65rem",
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
              }}
            >
              <li>
                <Link href="/" className="nav-link">
                  {nav.home}
                </Link>
              </li>
              <li>
                <Link href="/#method" className="nav-link">
                  {nav.method}
                </Link>
              </li>
              <li>
                <Link href="/sleep-lab" className="nav-link">
                  {nav.sleepLab}
                </Link>
              </li>
              <li>
                <Link href="/nutrition" className="nav-link">
                  {nav.nutrition}
                </Link>
              </li>
              <li>
                <Link href="/#packages" className="nav-link">
                  {nav.packages}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "1rem",
              }}
            >
              {t.connect}
            </div>
            <ul
              style={{
                listStyle: "none",
                display: "grid",
                gap: "0.65rem",
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
              }}
            >
              <li>
                <a
                  href="https://www.instagram.com/sonyuke/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link"
                >
                  Instagram: @sonyuke
                </a>
              </li>
              <li>
                <button
                  id="footer-sponsor-btn"
                  type="button"
                  className="nav-link"
                  onClick={onOpenSponsor}
                >
                  Sponsor & Corporate Wellness
                </button>
              </li>
              <li>
                <a
                  href="https://www.wobr.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link"
                >
                  Technology Partner: WOBR.AI
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="disclaimer-note" style={{ marginTop: "1.75rem" }}>
          {t.disclaimer}
        </p>

        <div className="footer-bottom">
          <span>{t.copyright}</span>
          <span>Bangkok · Phuket · Samui · Chiang Mai · Hua Hin</span>
        </div>
      </div>
    </footer>
  );
}
