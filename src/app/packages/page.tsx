import type { Metadata } from "next";
import PackagesPageClient from "@/components/PackagesPageClient";

export const metadata: Metadata = {
  title: "Packages & SON Sleep Collection — แพ็กเกจและสินค้า | SLEEP WITH SON",
  description:
    "เลือกแพ็กเกจเข้าร่วมกิจกรรม มานอนกับพี่สน ตั้งแต่ 1 ครั้ง, 10 ครั้ง, 20 ครั้ง VIP, Retreat และ Corporate Wellness",
};

export default function PackagesPage() {
  return <PackagesPageClient />;
}
