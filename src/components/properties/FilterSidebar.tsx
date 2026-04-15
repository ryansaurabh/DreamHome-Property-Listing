"use client";

import { FilterState, ListingType, PropertyType, FurnishingStatus } from "@/types/property";
import { CITIES, PROPERTY_TYPES, BEDROOM_OPTIONS } from "@/lib/constants";
import { formatPriceShort } from "@/lib/formatters";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface FilterSidebarProps {
  filters: FilterState;
  updateFilters: (updates: Partial<FilterState>) => void;
  resetFilters: () => void;
  activeFilterCount: number;
  onClose?: () => void;
  isMobile?: boolean;
}

export default function FilterSidebar({
  filters,
  updateFilters,
  resetFilters,
  activeFilterCount,
  onClose,
  isMobile = false,
}: FilterSidebarProps) {
  return (
    <div className={isMobile ? "p-4" : ""}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-secondary">Filters</h3>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs font-medium text-primary hover:underline"
            >
              Clear all
            </button>
          )}
          {isMobile && onClose && (
            <button onClick={onClose} className="rounded-lg p-1 hover:bg-gray-100">
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Listing Type */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-secondary">Listing Type</label>
        <div className="flex flex-wrap gap-2">
          {(["all", "buy", "rent", "commercial"] as const).map((type) => (
            <button
              key={type}
              onClick={() => updateFilters({ listingType: type })}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.listingType === type
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-muted hover:bg-gray-200"
              }`}
            >
              {type === "all" ? "All" : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* City */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-secondary">City</label>
        <select
          value={filters.city}
          onChange={(e) => updateFilters({ city: e.target.value })}
          className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        >
          <option value="">All Cities</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-secondary">Property Type</label>
        <div className="space-y-2">
          {PROPERTY_TYPES.map((type) => (
            <label key={type.value} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.propertyTypes.includes(type.value as PropertyType)}
                onChange={(e) => {
                  const val = type.value as PropertyType;
                  updateFilters({
                    propertyTypes: e.target.checked
                      ? [...filters.propertyTypes, val]
                      : filters.propertyTypes.filter((t) => t !== val),
                  });
                }}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-muted">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-secondary">Price Range</label>
        <div className="price-slider relative h-6">
          <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded bg-gray-200">
            <div
              className="absolute h-full rounded bg-primary"
              style={{
                left: `${(filters.priceRange[0] / 200_000_000) * 100}%`,
                right: `${100 - (filters.priceRange[1] / 200_000_000) * 100}%`,
              }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={200_000_000}
            step={500_000}
            value={filters.priceRange[0]}
            onChange={(e) =>
              updateFilters({
                priceRange: [Math.min(Number(e.target.value), filters.priceRange[1] - 500_000), filters.priceRange[1]],
              })
            }
            className="absolute top-0 z-10 w-full"
          />
          <input
            type="range"
            min={0}
            max={200_000_000}
            step={500_000}
            value={filters.priceRange[1]}
            onChange={(e) =>
              updateFilters({
                priceRange: [filters.priceRange[0], Math.max(Number(e.target.value), filters.priceRange[0] + 500_000)],
              })
            }
            className="absolute top-0 z-20 w-full"
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{filters.priceRange[0] > 0 ? formatPriceShort(filters.priceRange[0]) : "Min"}</span>
          <span>{filters.priceRange[1] < 200_000_000 ? formatPriceShort(filters.priceRange[1]) : "Max"}</span>
        </div>
      </div>

      {/* Bedrooms */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-secondary">Bedrooms</label>
        <div className="flex flex-wrap gap-2">
          {BEDROOM_OPTIONS.map((bed) => (
            <button
              key={bed}
              onClick={() => {
                updateFilters({
                  bedrooms: filters.bedrooms.includes(bed)
                    ? filters.bedrooms.filter((b) => b !== bed)
                    : [...filters.bedrooms, bed],
                });
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.bedrooms.includes(bed)
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-muted hover:bg-gray-200"
              }`}
            >
              {bed} BHK
            </button>
          ))}
        </div>
      </div>

      {/* Furnishing */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-secondary">Furnishing</label>
        <div className="space-y-2">
          {(["furnished", "semi-furnished", "unfurnished"] as FurnishingStatus[]).map((status) => (
            <label key={status} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.furnishing.includes(status)}
                onChange={(e) => {
                  updateFilters({
                    furnishing: e.target.checked
                      ? [...filters.furnishing, status]
                      : filters.furnishing.filter((f) => f !== status),
                  });
                }}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="capitalize text-muted">{status}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
