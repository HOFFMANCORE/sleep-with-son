"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ChevronRight, Home } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/data/translations";

interface BreadcrumbParent {
  href: string;
  label: Record<Locale, string>;
}

interface PageNavBarProps {
  currentLabel: Record<Locale, string>;
  parent?: BreadcrumbParent;
  fallbackHref?: string;
}

const LABELS: Record<Locale, { back: string; home: string }> = {
  th: { back: "ย้อนกลับ", home: "หน้าแรก" },
  en: { back: "Back", home: "Home" },
  zh: { back: "返回", home: "首页" },
};

export default function PageNavBar({
  currentLabel,
  parent,
  fallbackHref = "/",
}: PageNavBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useLocale();
  const l = LABELS[locale];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(parent ? parent.href : fallbackHref);
    }
  };

  return (
    <>
      {/* Top Subpage Action & Breadcrumb Strip (Desktop + Mobile) */}
      <div className="subpage-nav-strip">
        <div className="container subpage-nav-inner">
          <div className="subpage-nav-buttons">
            <button
              id="page-back-btn"
              type="button"
              className="subnav-pill-btn"
              onClick={handleBack}
            >
              <ArrowLeft size={15} />
              <span>{l.back}</span>
            </button>

            <Link href="/" id="page-home-btn" className="subnav-pill-btn home">
              <Home size={14} />
              <span>{l.home}</span>
            </Link>
          </div>

          <nav className="subpage-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">{l.home}</Link>
            {parent && (
              <>
                <ChevronRight size={13} />
                <Link href={parent.href}>{parent.label[locale]}</Link>
              </>
            )}
            <ChevronRight size={13} />
            <span className="crumb-current">{currentLabel[locale]}</span>
          </nav>
        </div>
      </div>

      {/* Mobile Floating Back & Home Dock so one-thumb return is always reachable */}
      <div className="mobile-subnav-dock" role="navigation" aria-label="Mobile quick return">
        <button
          id="mobile-dock-back"
          type="button"
          className="dock-btn"
          onClick={handleBack}
        >
          <ArrowLeft size={16} />
          <span>{l.back}</span>
        </button>
        <Link href="/" id="mobile-dock-home" className="dock-btn home">
          <Home size={16} />
          <span>{l.home}</span>
        </Link>
      </div>
    </>
  );
}
