"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { COPY, type Locale } from "@/data/translations";
import { EVENT_SCHEDULE } from "@/data/sleepMethod";
import Navbar from "./Navbar";
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";

type PhaseFilter = "all" | "prepare" | "practice" | "climax";

const EXP_COPY: Record<
  Locale,
  {
    filterAll: string;
    filterPrep: string;
    filterPractice: string;
    filterClimax: string;
    kitHeading: string;
    kitItems: { title: string; desc: string }[];
    reserveBtn: string;
    seePackages: string;
  }
> = {
  th: {
    filterAll: "กำหนดการทั้งหมด (13:00–17:00)",
    filterPrep: "ช่วงเปิดงาน & ปูพื้นฐาน",
    filterPractice: "ช่วงปฏิบัติจริง",
    filterClimax: "ช่วงไฮไลต์ Deep Rest",
    kitHeading: "ชุด Sleep Kit ส่วนตัวที่ทุกคนได้รับภายในงาน",
    kitItems: [
      { title: "เบาะ & หมอนรองรับต้นคอ", desc: "พื้นที่เอนกายส่วนตัวในห้องบอลรูม 5 ดาว" },
      { title: "ผ้าห่มสัมผัสนุ่ม", desc: "ปรับอุณหภูมิร่างกายให้ผ่อนคลายตลอด 4 ชม." },
      { title: "ผ้าปิดตาผ้าไหม", desc: "ตัดแสงรบกวนช่วง Sound Bath & Deep Rest" },
      { title: "ชาสมุนไพร & กลิ่นหอม", desc: "คาโมมายล์อุ่นและกลิ่นลาเวนเดอร์ธรรมชาติ" },
    ],
    reserveBtn: "จองสิทธิ์เข้าร่วมรอบแรก",
    seePackages: "ดูราคาแพ็กเกจทั้งหมด",
  },
  en: {
    filterAll: "Full Schedule (13:00–17:00)",
    filterPrep: "Opening & Science",
    filterPractice: "Hands-On Practice",
    filterClimax: "Deep Rest Climax",
    kitHeading: "Private Sleep Kit Prepared for Every Guest",
    kitItems: [
      { title: "Lounge Mat & Pillow", desc: "Dedicated personal rest space in a 5-star ballroom" },
      { title: "Soft Cashmere Throw", desc: "Cozy warmth throughout the 4-hour session" },
      { title: "Pure Silk Eye Mask", desc: "Total darkness during Sound Bath & Deep Rest" },
      { title: "Herbal Tea & Aroma", desc: "Warm chamomile infusion & lavender scent ritual" },
    ],
    reserveBtn: "Reserve Priority Spot",
    seePackages: "View All Passes & Pricing",
  },
  zh: {
    filterAll: "完整日程 (13:00–17:00)",
    filterPrep: "开场与科学",
    filterPractice: "沉浸实操",
    filterClimax: "高光深睡体验",
    kitHeading: "每位贵宾专属 Sleep Kit 疗愈礼盒",
    kitItems: [
      { title: "专属软垫与护颈枕", desc: "五星级宴会厅内的私享休憩空间" },
      { title: "亲肤羊绒毛毯", desc: "全程 4 小时温暖包裹" },
      { title: "真丝遮光眼罩", desc: "颂钵声浴与深睡时段的静谧保障" },
      { title: "洋甘菊热茶与芳疗", desc: "无咖啡因花草茶与天然薰衣草香氛" },
    ],
    reserveBtn: "预约首场优先席位",
    seePackages: "查看全部套餐价格",
  },
};

export default function ExperiencePageClient() {
  const { locale } = useLocale();
  const t = COPY[locale].experience;
  const c = EXP_COPY[locale];

  const [phase, setPhase] = useState<PhaseFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const slots =
    phase === "all"
      ? EVENT_SCHEDULE
      : EVENT_SCHEDULE.filter((s) => s.phase === phase);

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
          th: "อีเวนต์ 4 ชั่วโมง",
          en: "4-Hour Sanctuary",
          zh: "4 小时沉浸盛会",
        }}
      />

      <main className="subpage-main">
        <section className="subpage-hero compact">
          <div className="container subpage-hero-grid">
            <div>
              <span className="kicker">{t.kicker}</span>
              <h1 className="section-title">{t.title}</h1>
              <p className="section-lead">{t.lead}</p>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginTop: "1rem",
                  fontSize: "0.86rem",
                  color: "var(--gold)",
                }}
              >
                <MapPin size={15} />
                <span>{t.venueTag}</span>
              </div>
            </div>

            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-sound-bath.webp"
                alt="Son Yuke playing Tibetan singing bowl during 4-hour deep rest event"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
          </div>
        </section>

        {/* Interactive Schedule Filter + Climax Highlight */}
        <section className="section">
          <div className="container">
            <div className="mode-pill-row">
              {(
                [
                  { id: "all", label: c.filterAll },
                  { id: "prepare", label: c.filterPrep },
                  { id: "practice", label: c.filterPractice },
                  { id: "climax", label: c.filterClimax },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  id={`exp-phase-${tab.id}`}
                  type="button"
                  className={`mode-pill ${phase === tab.id ? "active" : ""}`}
                  onClick={() => setPhase(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="experience-grid" style={{ marginTop: "1.5rem" }}>
              <div className="experience-visual-col">
                <div className="climax-callout">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      color: "var(--gold)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      marginBottom: "0.45rem",
                    }}
                  >
                    <Sparkles size={14} />
                    <span>SIGNATURE MOMENT</span>
                  </div>
                  <h3>{t.climaxTitle}</h3>
                  <p>{t.climaxBody}</p>
                </div>

                <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
                  <Image
                    src="/images/son-yoga-nidra.webp"
                    alt="Deep rest supine Yoga Nidra experience"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                </div>
              </div>

              <div className="timeline">
                {slots.map((slot) => (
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

        {/* Private Sleep Kit Grid */}
        <section className="section section-surface">
          <div className="container">
            <h2 className="section-title" style={{ fontSize: "clamp(1.4rem, 2.6vw, 2rem)" }}>
              {c.kitHeading}
            </h2>
            <div className="kit-grid">
              {c.kitItems.map((item, idx) => (
                <div key={item.title} className="kit-card">
                  <span className="kit-num">0{idx + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="hub-bottom-links" style={{ marginTop: "2rem" }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => openReserve()}
              >
                {c.reserveBtn}
                <ArrowRight size={15} />
              </button>
              <Link href="/packages" className="btn-secondary">
                {c.seePackages}
              </Link>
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
