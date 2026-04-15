import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { CITIES, CITY_IMAGES } from "@/lib/constants";
import { properties } from "@/data/properties";

export default function BrowseByCities() {
  const cityCounts = CITIES.map((city) => ({
    name: city,
    count: properties.filter((p) => p.location.city === city).length,
    image: CITY_IMAGES[city],
  }));

  return (
    <section className="py-16">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-secondary">
            Browse by City
          </h2>
          <p className="mt-2 text-muted">
            Explore properties in India&apos;s most popular cities
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {cityCounts.map((city) => (
            <Link
              key={city.name}
              href={`/properties?city=${encodeURIComponent(city.name)}`}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-lg font-bold text-white">{city.name}</h3>
                  <p className="text-sm text-slate-300">
                    {city.count} {city.count === 1 ? "property" : "properties"}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
