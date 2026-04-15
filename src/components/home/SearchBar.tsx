"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlassIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { CITIES } from "@/lib/constants";
import { useDebounce } from "@/hooks/useDebounce";

const LOCALITIES = [
  "Andheri West, Mumbai",
  "Bandra West, Mumbai",
  "Powai, Mumbai",
  "Whitefield, Bangalore",
  "Koramangala, Bangalore",
  "Indiranagar, Bangalore",
  "Sector 62, Delhi",
  "Greater Noida West, Delhi",
  "Gachibowli, Hyderabad",
  "HITEC City, Hyderabad",
  "Hinjewadi, Pune",
  "Wakad, Pune",
  "Kharadi, Pune",
  "Adyar, Chennai",
  "Anna Nagar, Chennai",
  "Salt Lake, Kolkata",
  "New Town, Kolkata",
  "SG Highway, Ahmedabad",
];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debouncedQuery = useDebounce(query, 200);
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const suggestions = debouncedQuery
    ? [
        ...CITIES.filter((c) => c.toLowerCase().includes(debouncedQuery.toLowerCase())).map(
          (c) => ({ type: "city" as const, label: c, value: c })
        ),
        ...LOCALITIES.filter((l) => l.toLowerCase().includes(debouncedQuery.toLowerCase())).map(
          (l) => ({
            type: "locality" as const,
            label: l,
            value: l.split(", ")[1] || l,
          })
        ),
      ].slice(0, 6)
    : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(city: string) {
    setQuery("");
    setShowSuggestions(false);
    router.push(`/properties?city=${encodeURIComponent(city)}`);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      router.push(`/properties?search=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative">
        <MapPinIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search by city, locality, or builder..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => query && setShowSuggestions(true)}
          className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-32 text-sm shadow-lg transition-shadow placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          <MagnifyingGlassIcon className="mr-1.5 inline h-4 w-4" />
          Search
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full z-20 mt-2 w-full rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSelect(s.value)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-gray-50"
            >
              <MapPinIcon className="h-4 w-4 shrink-0 text-muted" />
              <span>
                {s.label}
                {s.type === "city" && (
                  <span className="ml-2 text-xs text-muted">City</span>
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
