"use client";

import Link from "next/link";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { Property } from "@/types/property";
import { formatPrice, formatArea } from "@/lib/formatters";
import Badge from "@/components/ui/Badge";
import ImageCarousel from "@/components/ui/ImageCarousel";

export default function PropertyCard({ property }: { property: Property }) {
  const listingBadge =
    property.listingType === "rent"
      ? "rent"
      : property.listingType === "buy"
        ? "buy"
        : "commercial";

  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        <ImageCarousel
          images={property.images}
          alt={property.title}
          showNavigation={false}
        />
        <div className="absolute left-3 top-3 z-10 flex gap-2">
          <Badge variant={listingBadge}>
            {property.listingType === "buy"
              ? "Buy"
              : property.listingType === "rent"
                ? "Rent"
                : "Commercial"}
          </Badge>
          {property.featured && (
            <Badge variant="warning">Featured</Badge>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="mb-1 flex items-baseline justify-between gap-2">
          <span className="text-xl font-bold text-secondary">
            {formatPrice(property.price)}
          </span>
          {property.listingType === "rent" && (
            <span className="text-sm text-muted">/month</span>
          )}
        </div>

        {property.pricePerSqFt > 0 && (
          <p className="text-xs text-muted">
            {"\u20B9"}{property.pricePerSqFt.toLocaleString("en-IN")} per sq.ft
          </p>
        )}

        <h3 className="mt-2 line-clamp-1 text-sm font-semibold text-secondary group-hover:text-primary">
          {property.title}
        </h3>

        <div className="mt-1 flex items-center gap-1 text-xs text-muted">
          <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">
            {property.location.locality}, {property.location.city}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-4 border-t border-border pt-3 text-xs text-muted">
          {property.bedrooms > 0 && (
            <span>{property.bedrooms} BHK</span>
          )}
          {property.bathrooms > 0 && (
            <span>{property.bathrooms} Bath</span>
          )}
          <span>{formatArea(property.area)}</span>
        </div>
      </div>
    </Link>
  );
}
