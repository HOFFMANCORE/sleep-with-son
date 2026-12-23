"use client";

import { useState } from "react";
import {
  Activity,
  Bluetooth,
  Brain,
  CheckCircle2,
  CircleDot,
  Unlink,
  Watch,
  X,
} from "lucide-react";
import type { Locale } from "@/data/translations";
import {
  WEARABLE_DEVICES,
  type WearableId,
  type WearablePreset,
} from "@/data/wearables";

interface WearableMockupModalProps {
  open: boolean;
  locale: Locale;
  connectedId: WearableId | null;
  onSelectDevice: (device: WearablePreset | null) => void;
  onClose: () => void;
}

const MODAL_COPY: Record<
  Locale,
  {
    kicker: string;
    title: string;
    subtitle: string;
    connecting: string;
    connected: string;
    connectBtn: string;
    disconnectBtn: string;
    demoNote: string;
  }
> = {
  th: {
    kicker: "WEARABLE & HEALTH DEVICE SYNC · MOCKUP",
    title: "เลือกเชื่อมต่อ Smartwatch หรืออุปกรณ์สุขภาพ",
    subtitle:
      "โหมดจำลองการเชื่อมต่อ (Interactive Mockup) — คลิกเลือกอุปกรณ์เพื่อดูตัวอย่างการดึงค่า Sleep Score, HRV และช่วงการนอนเข้าสู่ SON Sleep AI ทันที",
    connecting: "กำลังจับคู่สัญญาณ...",
    connected: "เชื่อมต่อแล้ว · Demo",
    connectBtn: "เชื่อมต่อ",
    disconnectBtn: "ยกเลิกการเชื่อมต่ออุปกรณ์นี้",
    demoNote:
      "* ปุ่มนี้เป็นต้นแบบ (UI Mockup) เพื่อแสดงแนวทางการเชื่อมต่อในอนาคต ยังไม่มีการดึงข้อมูลส่วนตัวหรือเชื่อมต่อ Bluetooth จริง",
  },
  en: {
    kicker: "WEARABLE & HEALTH DEVICE SYNC · MOCKUP",
    title: "Connect Your Smartwatch or Health Device",
    subtitle:
      "Interactive Concept Preview — select a device below to simulate syncing Sleep Score, HRV, Resting HR, and Sleep Stages into SON Sleep AI.",
    connecting: "Pairing signal...",
    connected: "Connected · Demo",
    connectBtn: "Connect",
    disconnectBtn: "Disconnect Device",
    demoNote:
      "* Interactive UI mockup showcasing planned wearable integration. No real Bluetooth pairing or personal health data is accessed.",
  },
  zh: {
    kicker: "智能穿戴与健康设备互联 · 概念演示",
    title: "选择连接智能手表或健康监测设备",
    subtitle:
      "互动模拟模式 — 点击下方任意设备，即可预览同步睡眠评分、HRV 与睡眠分期数据至 SON Sleep AI 的完整体验。",
    connecting: "正在模拟配对...",
    connected: "已连接 · 演示",
    connectBtn: "立即连接",
    disconnectBtn: "断开当前设备",
    demoNote:
      "* 当前为概念演示交互，用于展示未来可穿戴互联流程，不会真实读取您的蓝牙或个人健康数据。",
  },
};

export function WearableDeviceIcon({ id }: { id: WearableId }) {
  if (id === "eeg") return <Brain size={20} />;
  if (id === "oura") return <CircleDot size={20} />;
  if (id === "fitbit") return <Activity size={20} />;
  return <Watch size={20} />;
}

export default function WearableMockupModal({
  open,
  locale,
  connectedId,
  onSelectDevice,
  onClose,
}: WearableMockupModalProps) {
  const [pairingId, setPairingId] = useState<WearableId | null>(null);

  if (!open) return null;

  const c = MODAL_COPY[locale];

  const handlePair = (device: WearablePreset) => {
    if (pairingId) return;
    setPairingId(device.id);
    window.setTimeout(() => {
      setPairingId(null);
      onSelectDevice(device);
      onClose();
    }, 850);
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wearable-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !pairingId) onClose();
      }}
    >
      <div className="modal-card">
        <button
          id="wearable-modal-close"
          type="button"
          onClick={onClose}
          disabled={Boolean(pairingId)}
          aria-label="Close modal"
          style={{
            position: "absolute",
            top: "1.15rem",
            right: "1.15rem",
            color: "var(--text-muted)",
            padding: "0.25rem",
          }}
        >
          <X size={20} />
        </button>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--gold)",
          }}
        >
          <Bluetooth size={14} />
          <span>{c.kicker}</span>
        </div>

        <h3
          id="wearable-modal-title"
          style={{
            fontSize: "1.35rem",
            fontWeight: 600,
            marginTop: "0.4rem",
            paddingRight: "1.75rem",
            lineHeight: 1.3,
          }}
        >
          {c.title}
        </h3>
        <p
          style={{
            fontSize: "0.86rem",
            color: "var(--text-secondary)",
            marginTop: "0.45rem",
            lineHeight: 1.65,
          }}
        >
          {c.subtitle}
        </p>

        <div className="wearable-device-grid">
          {WEARABLE_DEVICES.map((device) => {
            const isConnected = connectedId === device.id;
            const isPairing = pairingId === device.id;

            return (
              <button
                key={device.id}
                id={`wearable-select-${device.id}`}
                type="button"
                className={`wearable-option ${isConnected ? "connected" : ""}`}
                disabled={Boolean(pairingId)}
                onClick={() => handlePair(device)}
              >
                <div className="wearable-option-left">
                  <div className="wearable-icon-box">
                    <WearableDeviceIcon id={device.id} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.94rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                      }}
                    >
                      {device.name}
                    </div>
                    <div
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--text-muted)",
                        marginTop: "0.12rem",
                      }}
                    >
                      {device.category[locale]}
                    </div>
                  </div>
                </div>

                <div style={{ flexShrink: 0 }}>
                  {isPairing ? (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        fontSize: "0.78rem",
                        color: "var(--gold-light)",
                      }}
                    >
                      <span className="wearable-spinner" />
                      {c.connecting}
                    </span>
                  ) : isConnected ? (
                    <span className="wearable-status-badge">
                      <CheckCircle2 size={12} />
                      {c.connected}
                    </span>
                  ) : (
                    <span
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "var(--gold-light)",
                      }}
                    >
                      {c.connectBtn}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {connectedId && (
          <button
            id="wearable-disconnect-btn"
            type="button"
            className="btn-secondary"
            style={{ width: "100%", marginTop: "0.95rem", fontSize: "0.84rem" }}
            onClick={() => {
              onSelectDevice(null);
              onClose();
            }}
          >
            <Unlink size={15} />
            {c.disconnectBtn}
          </button>
        )}

        <p className="disclaimer-note" style={{ marginTop: "0.95rem" }}>
          {c.demoNote}
        </p>
      </div>
    </div>
  );
}
