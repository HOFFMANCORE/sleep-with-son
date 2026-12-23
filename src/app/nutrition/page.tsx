import type { Metadata } from "next";
import NutritionLabClient from "@/components/NutritionLabClient";

export const metadata: Metadata = {
  title: "Sleep Nutrition Lab — โภชนาการเพื่อการหลับลึก | SLEEP WITH SON",
  description:
    "เครื่องคำนวณเวลาหยุดคาเฟอีน-มื้อเย็นเฉพาะคุณ คู่มืออาหารและเครื่องดื่มก่อนนอน และเช็กคะแนนโภชนาการคืนนี้ โดย SON WELLNESS",
};

export default function NutritionPage() {
  return <NutritionLabClient />;
}
