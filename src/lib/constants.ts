export const CITIES = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
] as const;

export { CITY_IMAGES } from "./images";

export const PROPERTY_TYPES = [
  { value: "apartment", label: "Apartment" },
  { value: "villa", label: "Villa" },
  { value: "house", label: "Independent House" },
  { value: "plot", label: "Plot" },
  { value: "penthouse", label: "Penthouse" },
  { value: "studio", label: "Studio" },
] as const;

export const AMENITIES = [
  "Swimming Pool",
  "Gym",
  "Parking",
  "Power Backup",
  "Lift",
  "Security",
  "Club House",
  "Children's Play Area",
  "Garden",
  "Sports Facility",
  "Rain Water Harvesting",
  "Intercom",
  "Gas Pipeline",
  "CCTV",
  "Fire Safety",
  "Visitor Parking",
] as const;

export const PRICE_RANGES = {
  buy: { min: 500_000, max: 100_000_000, step: 500_000 },
  rent: { min: 5_000, max: 500_000, step: 5_000 },
  commercial: { min: 1_000_000, max: 200_000_000, step: 1_000_000 },
} as const;

export const BEDROOM_OPTIONS = [1, 2, 3, 4, 5] as const;

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "area-desc", label: "Area: Largest First" },
] as const;

export const DEFAULT_FILTER_STATE = {
  listingType: "all" as const,
  city: "",
  propertyTypes: [],
  priceRange: [0, 200_000_000] as [number, number],
  bedrooms: [],
  furnishing: [],
  searchQuery: "",
  sortBy: "newest" as const,
};
