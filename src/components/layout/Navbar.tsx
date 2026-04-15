"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Bars3Icon, XMarkIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { HomeModernIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import Container from "@/components/ui/Container";

const navLinks = [
  { href: "/", label: "Home", listingType: null },
  { href: "/properties?listingType=buy", label: "Buy", listingType: "buy" },
  { href: "/properties?listingType=rent", label: "Rent", listingType: "rent" },
  { href: "/properties?listingType=commercial", label: "Commercial", listingType: "commercial" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentListingType = searchParams.get("listingType");

  function isActive(link: (typeof navLinks)[number]) {
    if (link.href === "/") return pathname === "/";
    if (!pathname?.startsWith("/properties")) return false;
    return link.listingType === currentListingType;
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <HomeModernIcon className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-secondary">
              Dream<span className="text-primary">Home</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive(link)
                    ? "bg-primary-light text-primary"
                    : "text-muted hover:bg-gray-50 hover:text-secondary"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/properties"
              className="group inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              Explore Properties
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            className="rounded-lg p-2 text-muted hover:bg-gray-50 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-border pb-4 md:hidden">
            <div className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={clsx(
                    "rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive(link)
                      ? "bg-primary-light text-primary"
                      : "text-muted hover:bg-gray-50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/properties"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                Explore Properties
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}
