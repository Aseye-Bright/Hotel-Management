import type { Metadata } from "next";
import TripDetailView from "@/features/portal/views/TripDetailView";

export const metadata: Metadata = { title: "Trip details", robots: { index: false } };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <TripDetailView params={params} />;
}