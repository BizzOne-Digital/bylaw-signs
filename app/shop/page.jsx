import { Suspense } from "react";
import Container from "@/components/ui/Container";
import ProductGrid from "@/components/products/ProductGrid";

export const metadata = {
  title: "Shop Signs",
  description:
    "Browse signage solutions for parking areas, managed properties, businesses and commercial spaces. Request a quote — no prices online.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <section className="bg-bg-light-blue py-16 lg:py-20">
        <Container className="flex flex-col gap-6 max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-red">
            Sign Catalog
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy tracking-tight leading-tight">
            Shop Professional Signs
          </h1>
          <p className="text-base sm:text-lg text-text/70 leading-relaxed">
            Browse signage solutions for parking areas, managed properties,
            businesses and commercial spaces.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <Suspense fallback={<div className="py-16 text-center text-text/50">Loading signs...</div>}>
            <ProductGrid />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
