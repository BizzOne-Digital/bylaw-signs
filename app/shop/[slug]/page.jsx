import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/products/ProductCard";
import ProductDetails from "@/components/products/ProductDetails";
import { products, getProductBySlug, getRelatedProducts } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.description,
    alternates: { canonical: `/shop/${product.slug}` },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <>
      <section className="py-14 lg:py-20 bg-white">
        <Container className="grid lg:grid-cols-2 gap-14">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-bg-soft shadow-lg">
            <Image
              src={product.image}
              alt={`${product.title} sign`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <ProductDetails product={product} />
        </Container>
      </section>

      <section className="py-16 bg-bg-soft">
        <Container className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-bold text-navy mb-3">Product Description</h2>
              <p className="text-sm text-text/70 leading-relaxed">
                {product.description} Manufactured with durable materials suited
                for long-term outdoor or indoor use in Canadian conditions.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy mb-3">Typical Uses</h2>
              <p className="text-sm text-text/70 leading-relaxed">
                Commonly used across condominiums, apartment buildings,
                commercial properties, parking facilities and managed
                communities that require clear, professional signage.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy mb-3">Available Customization</h2>
              <p className="text-sm text-text/70 leading-relaxed">
                Available in multiple sizes and materials, with support for
                custom wording, layout and quantity to match your property&apos;s
                requirements.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-20 bg-white">
          <Container className="flex flex-col gap-12">
            <SectionHeading eyebrow="You May Also Need" title="Related Signs" align="left" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
