import { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import PhotoGallery from "@/components/property-detail/PhotoGallery";
import PropertyInfo from "@/components/property-detail/PropertyInfo";
import AmenitiesList from "@/components/property-detail/AmenitiesList";
import LocationMap from "@/components/property-detail/LocationMap";
import ContactForm from "@/components/property-detail/ContactForm";
import SimilarProperties from "@/components/property-detail/SimilarProperties";
import { properties, getPropertyBySlug } from "@/data/properties";
import { formatPrice } from "@/lib/formatters";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };

  return {
    title: property.title,
    description: `${property.shortDescription}. ${formatPrice(property.price)} - ${property.location.locality}, ${property.location.city}`,
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) notFound();

  return (
    <div className="bg-light py-6">
      <Container>
        <PhotoGallery images={property.images} alt={property.title} />

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PropertyInfo property={property} />
            <AmenitiesList amenities={property.amenities} />
            <LocationMap
              lat={property.location.lat}
              lng={property.location.lng}
              title={property.location.address}
            />
          </div>

          <aside>
            <div className="sticky top-20">
              <ContactForm propertyTitle={property.title} />
            </div>
          </aside>
        </div>

        <SimilarProperties currentProperty={property} />
      </Container>
    </div>
  );
}
