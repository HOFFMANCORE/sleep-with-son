"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, X } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";
import { useLocale } from "@/context/LocaleContext";

interface NavbarProps {
  onOpenReserve: (packageName?: string) => void;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: "th", label: "TH" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
];

export default function Navbar({ onOpenReserve }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale } = useLocale();
  const pathname = usePathname();
  const t = COPY[locale].nav;

  const links = [
    { href: "/", label: t.home },
    { href: "/method", label: t.method },
    { href: "/experience", label: t.experience },
    { href: "/sleep-ai", label: t.sleepAi },
    { href: "/sleep-lab", label: t.sleepLab },
    { href: "/devices", label: t.devices },
    { href: "/nutrition", label: t.nutrition },
    { href: "/packages", label: t.packages },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link href="/" className="brand-mark" id="nav-brand-logo">
            <span className="brand-mark-top">
              <strong>SON</strong> WELLNESS
            </span>
            <span className="brand-mark-sub">SLEEP WITH SON</span>
          </Link>

          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {links.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`nav-link ${active ? "active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <div className="lang-switcher" role="group" aria-label="Language switcher">
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  id={`lang-btn-${item.code}`}
                  type="button"
                  className={`lang-btn ${locale === item.code ? "active" : ""}`}
                  onClick={() => setLocale(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              id="nav-reserve-btn"
              type="button"
              className="btn-primary nav-cta"
              onClick={() => onOpenReserve()}
            >
              {t.reserve}
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        {links.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-drawer-link"
              style={active ? { color: "var(--gold-light)", fontWeight: 600 } : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} style={{ color: "var(--gold)" }} />
            </Link>
          );
        })}
        <button
          id="mobile-reserve-btn"
          type="button"
          className="btn-primary"
          style={{ width: "100%", marginTop: "0.95rem" }}
          onClick={() => {
            setMenuOpen(false);
            onOpenReserve();
          }}
        >
          {t.reserve}
        </button>
      </div>
    </>
  );
}
