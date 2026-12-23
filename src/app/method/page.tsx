import type { Metadata } from "next";
import MethodPageClient from "@/components/MethodPageClient";

export const metadata: Metadata = {
  title: "10 ศาสตร์การนอน — SON Sleep Method | SLEEP WITH SON",
  description:
    "สำรวจครบทั้ง 10 ศาสตร์การดูแลการนอนหลับแบบองค์รวมโดย สน ยุกต์ ส่งไพศาล พร้อมภาพประกอบตรงตามแต่ละศาสตร์",
};

export default function MethodPage() {
  return <MethodPageClient />;
}
