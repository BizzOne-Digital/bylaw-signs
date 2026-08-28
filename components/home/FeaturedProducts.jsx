"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

const featured = products.slice(0, 8);

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-bg-soft">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <SectionHeading
            eyebrow="Featured Signs"
            title="Featured Signs"
            align="left"
          />
          <Button href="/shop" variant="secondary" className="shrink-0">
            View All Signs
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 pt-6 text-center">
          <p className="text-base font-semibold text-navy">Need custom wording?</p>
          <Button href="/contact" variant="primary">
            Request a Custom Sign
          </Button>
        </div>
      </Container>
    </section>
  );
}
