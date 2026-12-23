import type { Metadata } from "next";
import SleepLabClient from "@/components/SleepLabClient";

export const metadata: Metadata = {
  title: "SON Sleep Lab — ฝึกหายใจ & Smartwatch Sync | SLEEP WITH SON",
  description:
    "ทดลองเชื่อมต่อ Smartwatch / อุปกรณ์สุขภาพ (Demo), ฝึกหายใจ 4-7-8 และ Box Calm พร้อมเสียงขันทิเบต และแผนฟื้นฟูการนอน 7 วัน โดย SON WELLNESS",
};

export default function SleepLabPage() {
  return <SleepLabClient />;
}
