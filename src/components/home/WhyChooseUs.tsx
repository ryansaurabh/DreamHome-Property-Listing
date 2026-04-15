import {
  ShieldCheckIcon,
  MapIcon,
  CurrencyRupeeIcon,
} from "@heroicons/react/24/outline";
import Container from "@/components/ui/Container";

const features = [
  {
    icon: ShieldCheckIcon,
    title: "Verified Listings",
    description:
      "Every property is verified by our team to ensure authenticity and accurate information.",
  },
  {
    icon: MapIcon,
    title: "Pan India Coverage",
    description:
      "Browse properties across 8 major cities with detailed locality insights and map views.",
  },
  {
    icon: CurrencyRupeeIcon,
    title: "Best Prices",
    description:
      "Get the best deals directly from builders and owners. No hidden charges or brokerage.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-secondary">
            Why Choose DreamHome
          </h2>
          <p className="mt-2 text-muted">
            Your trusted partner in finding the perfect property
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border p-8 text-center transition-shadow hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-secondary">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
