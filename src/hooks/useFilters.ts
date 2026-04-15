"use client";

import { useState, useMemo, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  FilterState,
  PropertyType,
  FurnishingStatus,
} from "@/types/property";
import { properties } from "@/data/properties";
import { filterProperties } from "@/lib/filters";

function normalizeListingType(value: string | null): FilterState["listingType"] {
  if (value === "buy" || value === "rent" || value === "commercial") return value;
  return "all";
}

function normalizeSort(value: string | null): FilterState["sortBy"] {
  if (
    value === "price-asc" ||
    value === "price-desc" ||
    value === "newest" ||
    value === "area-desc"
  ) {
    return value;
  }
  return "newest";
}

type LocalOnlyFilters = Pick<
  FilterState,
  "propertyTypes" | "priceRange" | "bedrooms" | "furnishing"
>;

const DEFAULT_LOCAL: LocalOnlyFilters = {
  propertyTypes: [],
  priceRange: [0, 200_000_000],
  bedrooms: [],
  furnishing: [],
};

export function useFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL-driven fields: derived directly from searchParams each render.
  const listingType = normalizeListingType(searchParams.get("listingType"));
  const city = searchParams.get("city") || "";
  const searchQuery = searchParams.get("search") || "";
  const sortBy = normalizeSort(searchParams.get("sort"));

  // Local-only fields live in state (not in URL)
  const [localFilters, setLocalFilters] = useState<LocalOnlyFilters>(DEFAULT_LOCAL);

  const filters: FilterState = useMemo(
    () => ({
      listingType,
      city,
      searchQuery,
      sortBy,
      ...localFilters,
    }),
    [listingType, city, searchQuery, sortBy, localFilters]
  );

  const filteredProperties = useMemo(
    () => filterProperties(properties, filters),
    [filters]
  );

  const writeUrl = useCallback(
    (updates: {
      listingType?: FilterState["listingType"];
      city?: string;
      searchQuery?: string;
      sortBy?: FilterState["sortBy"];
    }) => {
      const params = new URLSearchParams(searchParams.toString());

      if ("listingType" in updates) {
        if (!updates.listingType || updates.listingType === "all") {
          params.delete("listingType");
        } else {
          params.set("listingType", updates.listingType);
        }
      }
      if ("city" in updates) {
        if (!updates.city) params.delete("city");
        else params.set("city", updates.city);
      }
      if ("searchQuery" in updates) {
        if (!updates.searchQuery) params.delete("search");
        else params.set("search", updates.searchQuery);
      }
      if ("sortBy" in updates) {
        if (!updates.sortBy || updates.sortBy === "newest") {
          params.delete("sort");
        } else {
          params.set("sort", updates.sortBy);
        }
      }

      const target = params.toString();
      const current = searchParams.toString();
      if (target === current) return;

      const newUrl = target ? `/properties?${target}` : "/properties";
      router.replace(newUrl, { scroll: false });
    },
    [router, searchParams]
  );

  const updateFilters = useCallback(
    (updates: Partial<FilterState>) => {
      const urlUpdates: Parameters<typeof writeUrl>[0] = {};
      const localUpdates: Partial<LocalOnlyFilters> = {};

      if ("listingType" in updates) urlUpdates.listingType = updates.listingType;
      if ("city" in updates) urlUpdates.city = updates.city;
      if ("searchQuery" in updates) urlUpdates.searchQuery = updates.searchQuery;
      if ("sortBy" in updates) urlUpdates.sortBy = updates.sortBy;

      if (updates.propertyTypes !== undefined)
        localUpdates.propertyTypes = updates.propertyTypes as PropertyType[];
      if (updates.priceRange !== undefined)
        localUpdates.priceRange = updates.priceRange;
      if (updates.bedrooms !== undefined)
        localUpdates.bedrooms = updates.bedrooms;
      if (updates.furnishing !== undefined)
        localUpdates.furnishing = updates.furnishing as FurnishingStatus[];

      if (Object.keys(urlUpdates).length > 0) writeUrl(urlUpdates);
      if (Object.keys(localUpdates).length > 0) {
        setLocalFilters((prev) => ({ ...prev, ...localUpdates }));
      }
    },
    [writeUrl]
  );

  const resetFilters = useCallback(() => {
    router.replace("/properties", { scroll: false });
    setLocalFilters(DEFAULT_LOCAL);
  }, [router]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (listingType !== "all") count++;
    if (city) count++;
    if (localFilters.propertyTypes.length > 0) count++;
    if (localFilters.priceRange[0] > 0 || localFilters.priceRange[1] < 200_000_000) count++;
    if (localFilters.bedrooms.length > 0) count++;
    if (localFilters.furnishing.length > 0) count++;
    return count;
  }, [listingType, city, localFilters]);

  return {
    filters,
    filteredProperties,
    updateFilters,
    resetFilters,
    activeFilterCount,
    totalCount: properties.length,
  };
}
