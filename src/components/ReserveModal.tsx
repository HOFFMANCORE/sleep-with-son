"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { COPY, type Locale } from "@/data/translations";

interface ReserveModalProps {
  open: boolean;
  locale: Locale;
  initialMode: "member" | "sponsor";
  initialPackage?: string;
  onClose: () => void;
}

const PACKAGE_OPTIONS: Record<Locale, string[]> = {
  th: [
    "นอนกับพี่สน 1 ครั้ง (฿4,590)",
    "นอนกับพี่สน 10 ครั้ง (฿39,900 · คุ้มกว่า 13%)",
    "นอนกับพี่สน 20 ครั้ง VIP (฿59,000 · คุ้มกว่า 35%)",
    "Sleep Retreat 2 วัน 1 คืน / Luxury 3 วัน 2 คืน",
    "Private Sleep Coaching Program (1:1)",
    "SON Sleep AI & Sleep Club Early Access",
  ],
  en: [
    "1-Session Sanctuary Pass (฿4,590)",
    "10-Session Restorative Club (฿39,900 · Save 13%)",
    "20-Session Inner Sanctuary VIP (฿59,000 · Save 35%)",
    "Sleep Retreat 2D1N / Luxury Retreat 3D2N",
    "Private Sleep Coaching Program (1-on-1)",
    "SON Sleep AI & Sleep Club Early Access",
  ],
  zh: [
    "单次深度疗愈席位 (฿4,590)",
    "10 次深度好眠会员卡 (฿39,900 · 立省 13%)",
    "20 次尊享黑金会员卡 VIP (฿59,000 · 立省 35%)",
    "两天一夜 / 三天两夜奢华睡眠静修营",
    "一对一私人睡眠教练计划 (1:1)",
    "SON Sleep AI 与会员俱乐部优先体验",
  ],
};

export default function ReserveModal({
  open,
  locale,
  initialMode,
  initialPackage,
  onClose,
}: ReserveModalProps) {
  const defaultOption = PACKAGE_OPTIONS[locale][0];
  const [mode, setMode] = useState<"member" | "sponsor">(initialMode);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [org, setOrg] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(
    initialPackage || defaultOption
  );
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const t = COPY[locale].modal;
  const localizedOptions = PACKAGE_OPTIONS[locale];
  const optionsToRender =
    initialPackage && !localizedOptions.includes(initialPackage)
      ? [initialPackage, ...localizedOptions]
      : localizedOptions;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="modal-card">
        <button
          id="close-reserve-modal"
          type="button"
          aria-label="Close modal"
          onClick={handleClose}
          style={{
            position: "absolute",
            top: "1.1rem",
            right: "1.1rem",
            color: "var(--text-muted)",
            padding: "0.35rem",
          }}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <span className="kicker" style={{ marginBottom: "0.35rem" }}>
              SON WELLNESS · PRIORITY LIST
            </span>
            <h3
              id="reserve-modal-title"
              style={{ fontSize: "1.32rem", fontWeight: 600, paddingRight: "2rem" }}
            >
              {mode === "member" ? t.titleReserve : t.titleSponsor}
            </h3>

            <div className="ai-tabs" style={{ marginTop: "0.95rem", marginBottom: "0.35rem", paddingBottom: "0.55rem" }}>
              <button
                id="modal-tab-member"
                type="button"
                className={`ai-tab-btn ${mode === "member" ? "active" : ""}`}
                onClick={() => setMode("member")}
              >
                {t.tabMember}
              </button>
              <button
                id="modal-tab-sponsor"
                type="button"
                className={`ai-tab-btn ${mode === "sponsor" ? "active" : ""}`}
                onClick={() => setMode("sponsor")}
              >
                {t.tabSponsor}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-row-2">
                <div>
                  <label className="form-label" htmlFor="reserve-name">
                    {t.nameLabel} *
                  </label>
                  <input
                    id="reserve-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder={t.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="reserve-contact">
                    {t.contactLabel} *
                  </label>
                  <input
                    id="reserve-contact"
                    type="text"
                    required
                    className="form-input"
                    placeholder={t.contactPlaceholder}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </div>
              </div>

              {mode === "member" ? (
                <div>
                  <label className="form-label" htmlFor="reserve-package">
                    {t.packageLabel}
                  </label>
                  <select
                    id="reserve-package"
                    className="form-select"
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                  >
                    {optionsToRender.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="form-label" htmlFor="reserve-org">
                    {t.orgLabel}
                  </label>
                  <input
                    id="reserve-org"
                    type="text"
                    className="form-input"
                    placeholder={t.orgPlaceholder}
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                  />
                </div>
              )}

              <div>
                <label className="form-label" htmlFor="reserve-note">
                  {t.noteLabel}
                </label>
                <textarea
                  id="reserve-note"
                  rows={2}
                  className="form-textarea"
                  placeholder={t.notePlaceholder}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <button
                id="submit-reserve-btn"
                type="submit"
                className="btn-primary"
                style={{ width: "100%", marginTop: "0.2rem" }}
              >
                {t.submitBtn}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "1.25rem 0.5rem" }}>
            <CheckCircle2
              size={44}
              style={{ color: "var(--gold)", margin: "0 auto 0.9rem" }}
            />
            <h3 style={{ fontSize: "1.45rem", fontWeight: 700 }}>
              {t.successTitle}
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                marginTop: "0.65rem",
                lineHeight: 1.75,
              }}
            >
              {t.successBody}
            </p>
            <div
              style={{
                marginTop: "1.15rem",
                padding: "0.85rem 1rem",
                background: "var(--bg-elevated)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.86rem",
                color: "var(--text-secondary)",
              }}
            >
              <div>
                <strong style={{ color: "var(--text-primary)" }}>{name}</strong> ·{" "}
                {contact}
              </div>
              <div style={{ color: "var(--gold)", marginTop: "0.2rem" }}>
                {mode === "member" ? selectedPackage : org || "Sponsor / Corporate"}
              </div>
            </div>
            <button
              id="modal-done-btn"
              type="button"
              className="btn-secondary"
              style={{ marginTop: "1.35rem" }}
              onClick={handleClose}
            >
              {t.closeBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
