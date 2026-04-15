import { Property } from "@/types/property";
import { formatPrice, formatArea, formatDate } from "@/lib/formatters";
import Badge from "@/components/ui/Badge";
import {
  MapPinIcon,
  CalendarDaysIcon,
  BuildingOfficeIcon,
} from "@heroicons/react/24/outline";

export default function PropertyInfo({ property }: { property: Property }) {
  const listingBadge =
    property.listingType === "rent" ? "rent" : property.listingType === "buy" ? "buy" : "commercial";

  const specs = [
    { label: "Area", value: formatArea(property.area) },
    ...(property.bedrooms > 0 ? [{ label: "Bedrooms", value: `${property.bedrooms} BHK` }] : []),
    ...(property.bathrooms > 0 ? [{ label: "Bathrooms", value: `${property.bathrooms}` }] : []),
    ...(property.balconies > 0 ? [{ label: "Balconies", value: `${property.balconies}` }] : []),
    { label: "Floor", value: property.floor },
    { label: "Furnishing", value: property.furnishing.replace("-", " ") },
    { label: "Facing", value: property.facing },
    { label: "Age", value: property.ageOfProperty },
  ];

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Badge variant={listingBadge}>
          {property.listingType === "buy" ? "For Sale" : property.listingType === "rent" ? "For Rent" : "Commercial"}
        </Badge>
        <Badge variant="outline">{property.propertyType}</Badge>
      </div>

      <h1 className="text-2xl font-bold text-secondary lg:text-3xl">
        {property.title}
      </h1>

      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted">
        <span className="flex items-center gap-1">
          <MapPinIcon className="h-4 w-4" />
          {property.location.address}, {property.location.locality}, {property.location.city}
        </span>
        <span className="flex items-center gap-1">
          <CalendarDaysIcon className="h-4 w-4" />
          Posted {formatDate(property.postedDate)}
        </span>
        <span className="flex items-center gap-1">
          <BuildingOfficeIcon className="h-4 w-4" />
          {property.builder}
        </span>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-primary">
          {formatPrice(property.price)}
        </span>
        {property.listingType === "rent" && (
          <span className="text-lg text-muted">/month</span>
        )}
        {property.pricePerSqFt > 0 && (
          <span className="text-sm text-muted">
            ({"\u20B9"}{property.pricePerSqFt.toLocaleString("en-IN")}/sq.ft)
          </span>
        )}
      </div>

      {/* Specs Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="rounded-xl border border-border p-3 text-center"
          >
            <p className="text-xs text-muted">{spec.label}</p>
            <p className="mt-0.5 text-sm font-semibold capitalize text-secondary">
              {spec.value}
            </p>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className="mt-6">
        <h2 className="mb-2 text-lg font-semibold text-secondary">About this property</h2>
        <p className="leading-relaxed text-muted">{property.description}</p>
      </div>
    </div>
  );
}
