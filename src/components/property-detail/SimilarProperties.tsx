import { Property } from "@/types/property";
import { properties } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";

export default function SimilarProperties({
  currentProperty,
}: {
  currentProperty: Property;
}) {
  const similar = properties
    .filter(
      (p) =>
        p.id !== currentProperty.id &&
        (p.location.city === currentProperty.location.city ||
          p.listingType === currentProperty.listingType)
    )
    .slice(0, 3);

  if (similar.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="mb-6 text-2xl font-bold text-secondary">
        Similar Properties
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {similar.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
