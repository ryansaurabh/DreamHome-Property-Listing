"use client";

import { Suspense, useState } from "react";
import {
  AdjustmentsHorizontalIcon,
  Squares2X2Icon,
  MapIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Container from "@/components/ui/Container";
import { useFilters } from "@/hooks/useFilters";
import FilterSidebar from "@/components/properties/FilterSidebar";
import PropertyGrid from "@/components/properties/PropertyGrid";
import MapView from "@/components/properties/MapView";
import { SORT_OPTIONS } from "@/lib/constants";

function PropertiesContent() {
  const {
    filters,
    filteredProperties,
    updateFilters,
    resetFilters,
    activeFilterCount,
    totalCount,
  } = useFilters();

  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <div className="min-h-screen bg-light">
      <div className="border-b border-border bg-white py-4">
        <Container>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-secondary">Properties</h1>
              <p className="text-sm text-muted">
                {filteredProperties.length} of {totalCount} properties
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={filters.sortBy}
                onChange={(e) => updateFilters({ sortBy: e.target.value as typeof filters.sortBy })}
                className="hidden rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none sm:block"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <div className="flex rounded-lg border border-border">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`rounded-l-lg p-2 transition-colors ${
                    viewMode === "grid" ? "bg-primary text-white" : "text-muted hover:bg-gray-50"
                  }`}
                >
                  <Squares2X2Icon className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode("map")}
                  className={`rounded-r-lg p-2 transition-colors ${
                    viewMode === "map" ? "bg-primary text-white" : "text-muted hover:bg-gray-50"
                  }`}
                >
                  <MapIcon className="h-5 w-5" />
                </button>
              </div>

              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="relative rounded-lg border border-border p-2 text-muted hover:bg-gray-50 lg:hidden"
              >
                <AdjustmentsHorizontalIcon className="h-5 w-5" />
                {activeFilterCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-20 rounded-2xl border border-border bg-white p-5">
              <FilterSidebar
                filters={filters}
                updateFilters={updateFilters}
                resetFilters={resetFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="min-w-0 flex-1">
            {/* Active Filters */}
            {activeFilterCount > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {filters.listingType !== "all" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
                    {filters.listingType}
                    <button onClick={() => updateFilters({ listingType: "all" })}>
                      <XMarkIcon className="h-3.5 w-3.5" />
                    </button>
                  </span>
                )}
                {filters.city && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
                    {filters.city}
                    <button onClick={() => updateFilters({ city: "" })}>
                      <XMarkIcon className="h-3.5 w-3.5" />
                    </button>
                  </span>
                )}
                {filters.bedrooms.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary"
                  >
                    {b} BHK
                    <button
                      onClick={() =>
                        updateFilters({ bedrooms: filters.bedrooms.filter((x) => x !== b) })
                      }
                    >
                      <XMarkIcon className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {viewMode === "grid" ? (
              <PropertyGrid properties={filteredProperties} />
            ) : (
              <MapView properties={filteredProperties} />
            )}
          </div>
        </div>
      </Container>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-white shadow-xl">
            <FilterSidebar
              filters={filters}
              updateFilters={updateFilters}
              resetFilters={resetFilters}
              activeFilterCount={activeFilterCount}
              onClose={() => setMobileFiltersOpen(false)}
              isMobile
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <PropertiesContent />
    </Suspense>
  );
}
