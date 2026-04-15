"use client";

import dynamic from "next/dynamic";
import { Property } from "@/types/property";

const MapViewInner = dynamic(() => import("./MapViewInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[500px] w-full items-center justify-center rounded-xl bg-gray-100 lg:h-[600px]">
      <div className="text-center">
        <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="text-sm text-muted">Loading map...</p>
      </div>
    </div>
  ),
});

export default function MapView({ properties }: { properties: Property[] }) {
  return <MapViewInner properties={properties} />;
}
