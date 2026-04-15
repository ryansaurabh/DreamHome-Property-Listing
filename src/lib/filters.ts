import { Property, FilterState } from "@/types/property";

export function filterProperties(properties: Property[], filters: FilterState): Property[] {
  let result = [...properties];

  if (filters.listingType !== "all") {
    result = result.filter((p) => p.listingType === filters.listingType);
  }

  if (filters.city) {
    result = result.filter((p) => p.location.city === filters.city);
  }

  if (filters.propertyTypes.length > 0) {
    result = result.filter((p) => filters.propertyTypes.includes(p.propertyType));
  }

  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 200_000_000) {
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );
  }

  if (filters.bedrooms.length > 0) {
    result = result.filter((p) => filters.bedrooms.includes(p.bedrooms));
  }

  if (filters.furnishing.length > 0) {
    result = result.filter((p) => filters.furnishing.includes(p.furnishing));
  }

  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.location.locality.toLowerCase().includes(query) ||
        p.location.city.toLowerCase().includes(query) ||
        p.builder.toLowerCase().includes(query)
    );
  }

  return sortProperties(result, filters.sortBy);
}

export function sortProperties(
  properties: Property[],
  sortBy: FilterState["sortBy"]
): Property[] {
  const sorted = [...properties];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "newest":
      return sorted.sort(
        (a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime()
      );
    case "area-desc":
      return sorted.sort((a, b) => b.area - a.area);
    default:
      return sorted;
  }
}
