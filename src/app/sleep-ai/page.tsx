import { Suspense } from "react";
import type { Metadata } from "next";
import SleepAiPageClient from "@/components/SleepAiPageClient";

export const metadata: Metadata = {
  title: "SON Sleep AI — โค้ชการนอน AI ตลอด 24 ชม. | SLEEP WITH SON",
  description:
    "ปรึกษาโค้ชการนอน AI ส่วนตัวจาก WOBR AI & DEEP PEACE จัดแผนก่อนนอนคืนนี้ เปิดเสียงบำบัดพร้อม Sleep Timer และบันทึก Sleep Diary",
};

export default function SleepAiPage() {
  return (
    <Suspense fallback={null}>
      <SleepAiPageClient />
    </Suspense>
  );
}
