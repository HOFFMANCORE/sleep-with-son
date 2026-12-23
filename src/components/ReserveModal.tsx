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

export default function ReserveModal({
  open,
  locale,
  initialMode,
  initialPackage,
  onClose,
}: ReserveModalProps) {
  const [mode, setMode] = useState<"member" | "sponsor">(initialMode);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [org, setOrg] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(
    initialPackage || "นอนกับพี่สน 1 ครั้ง (฿4,590)"
  );
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const t = COPY[locale].modal;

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
            top: "1.25rem",
            right: "1.25rem",
            color: "var(--text-muted)",
            padding: "0.35rem",
          }}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <span className="kicker" style={{ marginBottom: "0.5rem" }}>
              SON WELLNESS · PRIORITY LIST
            </span>
            <h3
              id="reserve-modal-title"
              className="font-thai-serif"
              style={{ fontSize: "1.45rem", fontWeight: 500, paddingRight: "2rem" }}
            >
              {mode === "member" ? t.titleReserve : t.titleSponsor}
            </h3>

            <div className="ai-tabs" style={{ marginTop: "1.25rem", marginBottom: "0.5rem" }}>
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
                    {initialPackage && (
                      <option value={initialPackage}>{initialPackage}</option>
                    )}
                    <option value="นอนกับพี่สน 1 ครั้ง (฿4,590)">
                      นอนกับพี่สน 1 ครั้ง (฿4,590)
                    </option>
                    <option value="นอนกับพี่สน 10 ครั้ง (฿39,900 · คุ้มกว่า 13%)">
                      นอนกับพี่สน 10 ครั้ง (฿39,900 · คุ้มกว่า 13%)
                    </option>
                    <option value="นอนกับพี่สน 20 ครั้ง VIP (฿59,000 · คุ้มกว่า 35%)">
                      นอนกับพี่สน 20 ครั้ง VIP (฿59,000 · คุ้มกว่า 35%)
                    </option>
                    <option value="Sleep Retreat 2D1N / 3D2N">
                      Sleep Retreat 2 วัน 1 คืน / Luxury 3 วัน 2 คืน
                    </option>
                    <option value="Private Sleep Coaching (1:1)">
                      Private Sleep Coaching Program (1:1)
                    </option>
                    <option value="SON Sleep AI & Sleep Club">
                      SON Sleep AI & Sleep Club Early Access
                    </option>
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
                  rows={3}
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
                style={{ width: "100%", marginTop: "0.4rem" }}
              >
                {t.submitBtn}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "1.5rem 0.5rem" }}>
            <CheckCircle2
              size={44}
              style={{ color: "var(--gold)", margin: "0 auto 1rem" }}
            />
            <h3
              className="font-thai-serif"
              style={{ fontSize: "1.55rem", fontWeight: 500 }}
            >
              {t.successTitle}
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                marginTop: "0.75rem",
                lineHeight: 1.8,
              }}
            >
              {t.successBody}
            </p>
            <div
              style={{
                marginTop: "1.25rem",
                padding: "0.9rem 1rem",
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
              <div style={{ color: "var(--gold)", marginTop: "0.25rem" }}>
                {mode === "member" ? selectedPackage : org || "Sponsor / Corporate"}
              </div>
            </div>
            <button
              id="modal-done-btn"
              type="button"
              className="btn-secondary"
              style={{ marginTop: "1.5rem" }}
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
