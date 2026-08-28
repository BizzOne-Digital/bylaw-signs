import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function ProductCard({ product }) {
  return (
    <div className="group flex flex-col rounded-xl overflow-hidden border border-border bg-white hover:shadow-xl transition-shadow duration-300">
      <Link
        href={`/shop/${product.slug}`}
        className="relative aspect-square bg-bg-soft overflow-hidden block"
      >
        <Image
          src={product.image}
          alt={`${product.title} sign`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-col gap-2 p-5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-red">
          {product.category}
        </span>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="text-base font-bold text-navy leading-snug hover:text-royal transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="text-sm text-text/60 leading-relaxed line-clamp-2">
          {product.description}
        </p>
        <div className="flex flex-col gap-2 mt-3">
          <Button href={`/shop/${product.slug}`} variant="secondary" showArrow={false} className="w-full text-xs">
            View Product
          </Button>
          <Button href="/contact" variant="primary" showArrow={false} className="w-full text-xs">
            Request Quote
          </Button>
        </div>
      </div>
    </div>
  );
}
