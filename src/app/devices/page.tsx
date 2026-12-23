import type { Metadata } from "next";
import DevicesHubClient from "@/components/DevicesHubClient";

export const metadata: Metadata = {
  title: "Smartwatch & Health Devices — อุปกรณ์สุขภาพ | SLEEP WITH SON",
  description:
    "เลือกเชื่อมต่อ Apple Watch, Garmin, Oura Ring, Fitbit หรือสายคาดคลื่นสมอง EEG และเปิดดูแดชบอร์ดสุขภาพเฉพาะรุ่น",
};

export default function DevicesPage() {
  return <DevicesHubClient />;
}
