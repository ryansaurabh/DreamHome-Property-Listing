"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import SearchBar from "./SearchBar";
import { HERO_IMAGE } from "@/lib/images";

const tabs = [
  { id: "buy", label: "Buy" },
  { id: "rent", label: "Rent" },
  { id: "commercial", label: "Commercial" },
] as const;

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<string>("buy");

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900/90" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Find Your <span className="text-primary">Dream Home</span>
          </h1>
          <p className="mb-8 text-lg text-slate-300">
            Explore thousands of properties across India&apos;s top cities.
            Buy, rent, or invest with confidence.
          </p>

          <div className="mb-6 flex justify-center gap-1">
            {tabs.map((tab) => (
              <Link
                key={tab.id}
                href={`/properties?listingType=${tab.id}`}
                onMouseEnter={() => setActiveTab(tab.id)}
                className={clsx(
                  "rounded-lg px-6 py-2.5 text-sm font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          <div className="flex justify-center">
            <SearchBar />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-white">20+</span>
              <span>Properties</span>
            </div>
            <div className="h-6 w-px bg-slate-600" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-white">8</span>
              <span>Cities</span>
            </div>
            <div className="h-6 w-px bg-slate-600" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-white">100%</span>
              <span>Verified</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
