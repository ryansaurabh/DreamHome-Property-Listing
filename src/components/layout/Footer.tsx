import Link from "next/link";
import { HomeModernIcon } from "@heroicons/react/24/solid";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-secondary text-slate-300">
      <Container className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <HomeModernIcon className="h-7 w-7 text-primary" />
              <span className="text-lg font-bold text-white">
                Dream<span className="text-primary">Home</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Find your perfect property across India. We connect buyers, renters,
              and investors with their dream properties.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/properties?listingType=buy" className="hover:text-white">Buy Property</Link></li>
              <li><Link href="/properties?listingType=rent" className="hover:text-white">Rent Property</Link></li>
              <li><Link href="/properties?listingType=commercial" className="hover:text-white">Commercial</Link></li>
              <li><Link href="/properties" className="hover:text-white">All Properties</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Top Cities
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/properties?city=Mumbai" className="hover:text-white">Mumbai</Link></li>
              <li><Link href="/properties?city=Bangalore" className="hover:text-white">Bangalore</Link></li>
              <li><Link href="/properties?city=Delhi" className="hover:text-white">Delhi</Link></li>
              <li><Link href="/properties?city=Pune" className="hover:text-white">Pune</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-2 text-sm">
              <li>support@dreamhome.in</li>
              <li>+91 98765 43210</li>
              <li>Mumbai, Maharashtra, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} DreamHome. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
