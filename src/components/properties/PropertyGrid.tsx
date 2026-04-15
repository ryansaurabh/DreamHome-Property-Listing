import { Property } from "@/types/property";
import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ properties }: { properties: Property[] }) {
  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16">
        <div className="mb-3 text-4xl">🏠</div>
        <h3 className="text-lg font-semibold text-secondary">No properties found</h3>
        <p className="mt-1 text-sm text-muted">
          Try adjusting your filters to see more results
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
