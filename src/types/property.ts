export type PropertyType = "apartment" | "villa" | "house" | "plot" | "penthouse" | "studio";
export type ListingType = "buy" | "rent" | "commercial";
export type FurnishingStatus = "furnished" | "semi-furnished" | "unfurnished";

export interface Property {
  id: string;
  title: string;
  slug: string;
  listingType: ListingType;
  propertyType: PropertyType;
  price: number;
  pricePerSqFt: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  floor: string;
  furnishing: FurnishingStatus;
  facing: string;
  ageOfProperty: string;
  description: string;
  shortDescription: string;
  images: string[];
  amenities: string[];
  location: {
    address: string;
    locality: string;
    city: string;
    state: string;
    pincode: string;
    lat: number;
    lng: number;
  };
  builder: string;
  postedDate: string;
  featured: boolean;
}

export interface FilterState {
  listingType: ListingType | "all";
  city: string;
  propertyTypes: PropertyType[];
  priceRange: [number, number];
  bedrooms: number[];
  furnishing: FurnishingStatus[];
  searchQuery: string;
  sortBy: "price-asc" | "price-desc" | "newest" | "area-desc";
}
