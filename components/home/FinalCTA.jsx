import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-dark-navy">
      <Container className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
          Looking for Signs for Your Property?
        </h2>
        <p className="text-white/70 text-base leading-relaxed">
          Contact us today and tell us what you need. We&apos;ll help you
          find the right signage solution.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Button href="/contact" variant="primary">
            Get a Quote
          </Button>
          <Button href="/shop" variant="outlineWhite">
            Browse Products
          </Button>
        </div>
      </Container>
    </section>
  );
}
