import Container from "@/components/ui/Container";
import PropertyCard from "@/components/properties/PropertyCard";
import { getFeaturedProperties } from "@/data/properties";
import Link from "next/link";

export default function FeaturedProperties() {
  const featured = getFeaturedProperties();

  return (
    <section className="bg-light py-16">
      <Container>
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-secondary">
              Featured Properties
            </h2>
            <p className="mt-2 text-muted">
              Handpicked properties recommended for you
            </p>
          </div>
          <Link
            href="/properties"
            className="hidden text-sm font-medium text-primary hover:underline sm:block"
          >
            View All Properties &rarr;
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 6).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/properties"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All Properties &rarr;
          </Link>
        </div>
      </Container>
    </section>
  );
}
