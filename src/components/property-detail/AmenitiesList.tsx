import { CheckCircleIcon } from "@heroicons/react/24/solid";

export default function AmenitiesList({ amenities }: { amenities: string[] }) {
  return (
    <div className="mt-6">
      <h2 className="mb-3 text-lg font-semibold text-secondary">Amenities</h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {amenities.map((amenity) => (
          <div
            key={amenity}
            className="flex items-center gap-2 rounded-lg border border-border p-2.5 text-sm"
          >
            <CheckCircleIcon className="h-5 w-5 shrink-0 text-emerald-500" />
            <span className="text-muted">{amenity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
