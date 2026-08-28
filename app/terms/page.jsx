import Container from "@/components/ui/Container";

export const metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <Container className="max-w-3xl flex flex-col gap-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
          Terms of Use
        </h1>
        <p className="text-sm text-text/70 leading-relaxed">
          By using this website, you agree to use it for lawful purposes
          only. Product listings are provided for informational purposes;
          all pricing is provided on request via quote. For questions about
          these terms, please contact our team directly.
        </p>
      </Container>
    </section>
  );
}
