import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Order" };
export default async function GuestOrder({ params }: { params: Promise<{ qrToken: string; trackingToken: string }> }) {
  const { qrToken } = await params;
  return <main className="page"><PlaceholderPage title="Order status" description="Items, total, stage, ETA and guest requests will appear here. Access to the order will later be verified by the tracking token." backHref={`/t/${encodeURIComponent(qrToken)}`} backLabel="Back to menu" /></main>;
}
