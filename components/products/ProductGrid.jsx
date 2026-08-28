"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import ProductFilters from "@/components/products/ProductFilters";
import { products, categories } from "@/data/products";

export default function ProductGrid() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category");
  const activeParamCategory = categories.includes(paramCategory)
    ? paramCategory
    : "All Signs";

  const [category, setCategory] = useState(activeParamCategory);
  const [lastParamCategory, setLastParamCategory] = useState(activeParamCategory);
  const [query, setQuery] = useState("");

  if (activeParamCategory !== lastParamCategory) {
    setLastParamCategory(activeParamCategory);
    setCategory(activeParamCategory);
  }

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "All Signs" || p.category === category;
      const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <ProductFilters active={category} onChange={setCategory} categories={categories} />

        <div className="relative w-full sm:w-64 shrink-0">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text/40"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search signs..."
            aria-label="Search signs"
            className="w-full rounded-md border border-border bg-white pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-navy"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-text/60 py-16">
          No signs match your search. Try a different keyword or category.
        </p>
      )}
    </div>
  );
}
