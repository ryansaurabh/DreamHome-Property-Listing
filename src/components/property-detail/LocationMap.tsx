"use client";

import dynamic from "next/dynamic";

const MapContent = dynamic(
  () => import("./LocationMapInner"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 items-center justify-center rounded-xl bg-gray-100">
        <p className="text-sm text-muted">Loading map...</p>
      </div>
    ),
  }
);

export default function LocationMap({ lat, lng, title }: { lat: number; lng: number; title: string }) {
  return (
    <div className="mt-6">
      <h2 className="mb-3 text-lg font-semibold text-secondary">Location</h2>
      <MapContent lat={lat} lng={lng} title={title} />
    </div>
  );
}
