"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bluetooth,
  CheckCircle2,
  Unlink,
  Watch,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/data/translations";
import {
  WEARABLE_DEVICES,
  getWearableById,
  type WearableId,
  type WearablePreset,
} from "@/data/wearables";
import { useWearableStorage } from "@/hooks/useSleepStorage";
import Navbar from "./Navbar";
import PageNavBar from "./PageNavBar";
import Footer from "./Footer";
import ReserveModal from "./ReserveModal";
import { WearableDeviceIcon } from "./WearableMockupModal";

const HUB_COPY: Record<
  Locale,
  {
    crumb: string;
    kicker: string;
    titleThin: string;
    titleBold: string;
    lead: string;
    activeBannerTitle: string;
    inspectBtn: string;
    connectBtn: string;
    connecting: string;
    connectedBadge: string;
    disconnectBtn: string;
    disclaimer: string;
  }
> = {
  th: {
    crumb: "อุปกรณ์สุขภาพ",
    kicker: "WEARABLE & EEG ECOSYSTEM",
    titleThin: "เชื่อมต่ออุปกรณ์สุขภาพ ",
    titleBold: "และดูข้อมูลเชิงลึก",
    lead: "เลือกเชื่อมต่อ Smartwatch แหวนสุขภาพ หรือสายคาดคลื่นสมอง EEG แล้วกดเข้าไปสำรวจแดชบอร์ดข้อมูลสุขภาพที่ออกแบบเฉพาะสำหรับแต่ละรุ่นได้ทันที",
    activeBannerTitle: "อุปกรณ์ที่เชื่อมต่ออยู่ขณะนี้ (Demo Mode)",
    inspectBtn: "ดูข้อมูลสุขภาพเฉพาะรุ่น",
    connectBtn: "เชื่อมต่อ (Demo)",
    connecting: "กำลังจับคู่...",
    connectedBadge: "เชื่อมต่ออยู่",
    disconnectBtn: "ยกเลิกเชื่อมต่อ",
    disclaimer:
      "* โหมดจำลองการเชื่อมต่อ (Interactive Mockup) เพื่อแสดงรูปแบบแดชบอร์ดของแต่ละอุปกรณ์ ยังไม่มีการดึงข้อมูลส่วนตัวจริง และไม่ใช่การตรวจวินิจฉัยทางการแพทย์",
  },
  en: {
    crumb: "Health Devices",
    kicker: "WEARABLE & EEG ECOSYSTEM",
    titleThin: "Connect Wearables & ",
    titleBold: "Inspect Health Data",
    lead: "Pair your Smartwatch, Smart Ring, or EEG Headband in Demo Mode—then open each device’s tailored sleep & recovery dashboard.",
    activeBannerTitle: "Currently Paired Device (Demo Mode)",
    inspectBtn: "Open Health Dashboard",
    connectBtn: "Connect (Demo)",
    connecting: "Pairing...",
    connectedBadge: "Connected",
    disconnectBtn: "Disconnect",
    disclaimer:
      "* Interactive concept mockup illustrating per-device health dashboards. No real Bluetooth pairing or medical diagnosis is performed.",
  },
  zh: {
    crumb: "健康设备",
    kicker: "智能穿戴与 EEG 生态",
    titleThin: "连接健康设备 ",
    titleBold: "查看专属睡眠数据",
    lead: "选择您的智能手表、智能指环或 EEG 脑电头环模拟连接，即可点击进入为该型号量身定制的健康与睡眠数据面板。",
    activeBannerTitle: "当前已连接设备（演示模式）",
    inspectBtn: "查看专属健康面板",
    connectBtn: "模拟连接",
    connecting: "配对中...",
    connectedBadge: "已连接",
    disconnectBtn: "断开连接",
    disclaimer:
      "* 以上为交互演示原型，不读取真实蓝牙或个人隐私数据，所展示指标仅供生活方式参考。",
  },
};

export default function DevicesHubClient() {
  const { locale } = useLocale();
  const c = HUB_COPY[locale];

  const [connectedId, setConnectedId] = useWearableStorage();
  const [pairingId, setPairingId] = useState<WearableId | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"member" | "sponsor">("member");
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);

  const activeDevice = getWearableById(connectedId);

  const handlePair = (device: WearablePreset) => {
    if (pairingId) return;
    setPairingId(device.id);
    window.setTimeout(() => {
      setPairingId(null);
      setConnectedId(device.id);
    }, 700);
  };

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
      <PageNavBar currentLabel={{ th: "อุปกรณ์สุขภาพ", en: "Devices", zh: "健康设备" }} />

      <main className="subpage-main">
        {/* Clean Concise Hero */}
        <section className="subpage-hero compact">
          <div className="container subpage-hero-grid">
            <div>
              <span className="kicker">{c.kicker}</span>
              <h1 className="section-title">
                <span className="w-thin">{c.titleThin}</span>
                <strong>{c.titleBold}</strong>
              </h1>
              <p className="section-lead">{c.lead}</p>

              {activeDevice && (
                <div className="active-device-banner">
                  <div>
                    <div className="active-banner-kicker">
                      <CheckCircle2 size={14} />
                      <span>{c.activeBannerTitle}</span>
                    </div>
                    <div className="active-banner-name">
                      {activeDevice.name} · Score {activeDevice.score}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                    <Link
                      href={`/devices/${activeDevice.id}`}
                      id="active-device-inspect-link"
                      className="btn-primary"
                      style={{ padding: "0.62rem 1.1rem", fontSize: "0.84rem" }}
                    >
                      {c.inspectBtn}
                      <ArrowRight size={15} />
                    </Link>
                    <button
                      id="active-device-disconnect"
                      type="button"
                      className="btn-secondary"
                      style={{ padding: "0.62rem 0.9rem", fontSize: "0.82rem" }}
                      onClick={() => setConnectedId(null)}
                    >
                      <Unlink size={14} />
                      {c.disconnectBtn}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="editorial-photo" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/images/son-sleep-science.webp"
                alt="Son Yuke viewing sleep metrics on minimalist smartwatch"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
          </div>
        </section>

        {/* 5 Device Cards Grid — Connect OR Open Dedicated Health Dashboard */}
        <section className="section">
          <div className="container">
            <div className="device-hub-grid">
              {WEARABLE_DEVICES.map((device) => {
                const isConnected = connectedId === device.id;
                const isPairing = pairingId === device.id;

                return (
                  <article
                    key={device.id}
                    className={`device-hub-card ${isConnected ? "connected" : ""}`}
                  >
                    <div>
                      <div className="device-hub-top">
                        <div className="wearable-icon-box">
                          <WearableDeviceIcon id={device.id} />
                        </div>
                        {isConnected ? (
                          <span className="wearable-status-badge">
                            <CheckCircle2 size={12} />
                            {c.connectedBadge}
                          </span>
                        ) : (
                          <span className="device-proto-tag">{device.shortName}</span>
                        )}
                      </div>

                      <h2 className="device-hub-title">{device.name}</h2>
                      <p className="device-hub-desc">{device.summary[locale]}</p>

                      {/* Preview 3 Key Metrics specific to this device */}
                      <div className="device-mini-kpis">
                        <div>
                          <span>Score</span>
                          <strong>{device.score}</strong>
                        </div>
                        <div>
                          <span>{device.extraLabel[locale]}</span>
                          <strong>{device.extraValue}</strong>
                        </div>
                        <div>
                          <span>Resting HR</span>
                          <strong>{device.restingHr}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="device-hub-actions">
                      <Link
                        href={`/devices/${device.id}`}
                        id={`open-device-${device.id}`}
                        className="btn-primary"
                        style={{ flex: 1, padding: "0.72rem 1rem", fontSize: "0.84rem" }}
                      >
                        {c.inspectBtn}
                        <ArrowRight size={15} />
                      </Link>

                      <button
                        id={`pair-device-${device.id}`}
                        type="button"
                        className="btn-secondary"
                        style={{ padding: "0.72rem 0.95rem", fontSize: "0.82rem" }}
                        disabled={Boolean(pairingId)}
                        onClick={() =>
                          isConnected ? setConnectedId(null) : handlePair(device)
                        }
                      >
                        {isPairing ? (
                          <>
                            <span className="wearable-spinner" />
                            <span>{c.connecting}</span>
                          </>
                        ) : isConnected ? (
                          <>
                            <Unlink size={14} />
                            <span>{c.disconnectBtn}</span>
                          </>
                        ) : (
                          <>
                            <Bluetooth size={14} />
                            <span>{c.connectBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="hub-bottom-links">
              <Link href="/sleep-lab" className="btn-secondary">
                <Watch size={15} />
                {locale === "th"
                  ? "ไปฝึกหายใจใน SON Sleep Lab"
                  : locale === "zh"
                    ? "前往睡眠实验室练习呼吸"
                    : "Practice in SON Sleep Lab"}
                <ArrowRight size={15} />
              </Link>
            </div>

            <p className="disclaimer-note" style={{ marginTop: "1.5rem" }}>
              {c.disclaimer}
            </p>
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
