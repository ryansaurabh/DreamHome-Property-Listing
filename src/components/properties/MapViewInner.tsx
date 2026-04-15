"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import { Property } from "@/types/property";
import { formatPrice } from "@/lib/formatters";

// Fix default marker icons
const defaultIcon = L.icon({
  iconUrl: "/leaflet/marker-icon.png",
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  shadowUrl: "/leaflet/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function FitBounds({ properties }: { properties: Property[] }) {
  const map = useMap();

  useEffect(() => {
    if (properties.length === 0) return;
    const bounds = L.latLngBounds(
      properties.map((p) => [p.location.lat, p.location.lng])
    );
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
  }, [properties, map]);

  return null;
}

export default function MapViewInner({ properties }: { properties: Property[] }) {
  const center: [number, number] =
    properties.length > 0
      ? [properties[0].location.lat, properties[0].location.lng]
      : [20.5937, 78.9629]; // India center

  return (
    <MapContainer
      center={center}
      zoom={5}
      className="h-[500px] w-full rounded-xl lg:h-[600px]"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds properties={properties} />
      {properties.map((property) => (
        <Marker
          key={property.id}
          position={[property.location.lat, property.location.lng]}
          icon={defaultIcon}
        >
          <Popup>
            <div className="w-52">
              <div
                className="h-28 w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${property.images[0]})` }}
              />
              <div className="p-2">
                <p className="text-sm font-bold text-primary">
                  {formatPrice(property.price)}
                  {property.listingType === "rent" && (
                    <span className="text-xs font-normal text-gray-500">/mo</span>
                  )}
                </p>
                <p className="mt-0.5 line-clamp-1 text-xs font-medium">
                  {property.title}
                </p>
                <p className="text-xs text-gray-500">
                  {property.location.locality}, {property.location.city}
                </p>
                <Link
                  href={`/properties/${property.slug}`}
                  className="mt-2 block rounded bg-primary px-2 py-1 text-center text-xs font-medium text-white hover:bg-primary-dark"
                >
                  View Details
                </Link>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
