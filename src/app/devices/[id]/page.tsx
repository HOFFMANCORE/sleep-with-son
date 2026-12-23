import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WEARABLE_DEVICES, getWearableById } from "@/data/wearables";
import DeviceDetailClient from "@/components/DeviceDetailClient";

interface DeviceDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return WEARABLE_DEVICES.map((device) => ({ id: device.id }));
}

export async function generateMetadata({
  params,
}: DeviceDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const device = getWearableById(id);
  if (!device) {
    return { title: "Device Not Found | SLEEP WITH SON" };
  }
  return {
    title: `${device.name} — Sleep Telemetry | SLEEP WITH SON`,
    description: device.summary.th,
  };
}

export default async function DeviceDetailPage({
  params,
}: DeviceDetailPageProps) {
  const { id } = await params;
  const device = getWearableById(id);
  if (!device) notFound();

  return <DeviceDetailClient device={device} />;
}
