// Curated real estate photos from Unsplash (free to use)
// Format: https://images.unsplash.com/photo-{id}?w=800&q=80&auto=format

const U = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

// Exterior / Building shots
export const EXTERIOR_IMAGES = [
  U("photo-1564013799919-ab600027ffc6"), // Luxury house with pool
  U("photo-1512917774080-9991f1c4c750"), // Modern mansion
  U("photo-1613490493576-7fde63acd811"), // Luxury modern white
  U("photo-1600585154340-be6161a56a0c"), // Modern home exterior
  U("photo-1570129477492-45c003edd2be"), // Suburban beige house
  U("photo-1605146769289-440113cc3d00"), // Villa with pool aerial
  U("photo-1599809275671-b5942cabc7a2"), // Villa dusk
  U("photo-1582268611958-ebfd161ef9cf"), // Apartment building
  U("photo-1600596542815-ffad4c1539a9"), // Apartment tower
  U("photo-1545324418-cc1a3fa10c00"), // Modern apartment exterior
  U("photo-1580587771525-78b9dba3b914"), // White villa
  U("photo-1523217582562-09d0def993a6"), // Townhouse
];

// Living room / interior shots
export const LIVING_IMAGES = [
  U("photo-1560448204-e02f11c3d0e2"), // Modern living room
  U("photo-1522708323590-d24dbb6b0267"), // Bright living room
  U("photo-1540518614846-7eded433c457"), // Cozy living
  U("photo-1600210492486-724fe5c67fb0"), // Loft interior
  U("photo-1600607687939-ce8a6c25118c"), // Penthouse interior
  U("photo-1600607687644-c7171b42498f"), // Luxury interior
  U("photo-1493809842364-78817add7ffb"), // Condo interior
  U("photo-1502672260266-1c1ef2d93688"), // Apartment interior
  U("photo-1600210491892-03d54c0aaf87"), // Wooden living
  U("photo-1615873968403-89e068629265"), // Modern minimalist
];

// Kitchen shots
export const KITCHEN_IMAGES = [
  U("photo-1556909114-f6e7ad7d3136"), // Modern kitchen
  U("photo-1600566753190-17f0baa2a6c3"), // Bright kitchen
  U("photo-1600585154526-990dced4db0d"), // Luxury kitchen
  U("photo-1556912173-3bb406ef7e77"), // White kitchen
  U("photo-1600607687920-4e2a09cf159d"), // Modern marble kitchen
];

// Bedroom shots
export const BEDROOM_IMAGES = [
  U("photo-1522771739844-6a9f6d5f14af"), // Modern bedroom
  U("photo-1540518614846-7eded433c457"), // Cozy bedroom
  U("photo-1560185007-cde436f6a4d0"), // White bedroom
  U("photo-1616594039964-ae9021a400a0"), // Luxury bedroom
  U("photo-1616046229478-9901c5536a45"), // Minimalist bedroom
];

// Bathroom shots
export const BATHROOM_IMAGES = [
  U("photo-1552321554-5fefe8c9ef14"), // Modern bathroom
  U("photo-1620626011761-996317b8d101"), // Luxury bathroom
  U("photo-1600566753376-12c8ab7fb75b"), // Bright bathroom
];

// Commercial / office spaces
export const COMMERCIAL_IMAGES = [
  U("photo-1497366216548-37526070297c"), // Modern office
  U("photo-1497366754035-f200968a6e72"), // Office space
  U("photo-1517502884422-41eaead166d4"), // Corporate
  U("photo-1604328698692-f76ea9498e76"), // Office lobby
  U("photo-1556761175-5973dc0f32e7"), // Business center
];

// Plot / land
export const PLOT_IMAGES = [
  U("photo-1500382017468-9049fed747ef"), // Green field
  U("photo-1475924156734-496f6cac6ec1"), // Empty plot
  U("photo-1592595896616-c37162298647"), // Land with greenery
];

// City skyline images (for city tiles)
export const CITY_IMAGES: Record<string, string> = {
  Mumbai: U("photo-1529253355930-ddbe423a2ac7"), // Mumbai skyline
  Delhi: U("photo-1587474260584-136574528ed5"), // Delhi Gate
  Bangalore: U("photo-1596176530529-78163a4f7af2"), // Bangalore
  Hyderabad: U("photo-1621996659490-3275b4d0d951"), // Charminar
  Pune: U("photo-1558449907-1b86116a1e74"), // Pune scene
  Chennai: U("photo-1582510003544-4d00b7f74220"), // Chennai
  Kolkata: U("photo-1558431382-27e303142255"), // Howrah Bridge
  Ahmedabad: U("photo-1599661046289-e31897846e41"), // Ahmedabad
};

// Hero background
export const HERO_IMAGE = U("photo-1560518883-ce09059eeffa");

/**
 * Build a realistic image set for a property based on its listing type.
 * Returns 4-6 images mixing exterior + interior shots.
 */
export function buildPropertyImages(
  seed: number,
  listingType: "buy" | "rent" | "commercial",
  propertyType: string
): string[] {
  // Pseudo-random but deterministic based on seed
  const pick = (arr: string[], offset: number) => arr[(seed + offset) % arr.length];

  if (listingType === "commercial") {
    return [
      pick(COMMERCIAL_IMAGES, 0),
      pick(COMMERCIAL_IMAGES, 1),
      pick(COMMERCIAL_IMAGES, 2),
      pick(COMMERCIAL_IMAGES, 3),
    ];
  }

  if (propertyType === "plot") {
    return [
      pick(PLOT_IMAGES, 0),
      pick(PLOT_IMAGES, 1),
      pick(PLOT_IMAGES, 2),
    ];
  }

  // Residential: mix of exterior + interior
  return [
    pick(EXTERIOR_IMAGES, 0),
    pick(LIVING_IMAGES, 1),
    pick(BEDROOM_IMAGES, 2),
    pick(KITCHEN_IMAGES, 3),
    pick(LIVING_IMAGES, 4),
    pick(BATHROOM_IMAGES, 5),
  ];
}
