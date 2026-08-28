import {
  ShieldCheck,
  ParkingSquare,
  Home,
  Building2,
  AlertTriangle,
  PenTool,
  Type,
  Layers,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";

export const metadata = {
  title: "Services",
  description:
    "Bylaw, parking, private property, safety and custom signage services for condominiums, commercial properties and businesses.",
  alternates: { canonical: "/services" },
};

const icons = {
  ShieldCheck,
  ParkingSquare,
  Home,
  Building2,
  AlertTriangle,
  PenTool,
  Type,
  Layers,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-bg-light-blue py-16 lg:py-20">
        <Container className="flex flex-col gap-6 max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-red">
            What We Offer
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy tracking-tight leading-tight">
            Professional Signage Solutions
          </h1>
          <p className="text-base sm:text-lg text-text/70 leading-relaxed">
            From parking and property signs to fully custom designs, we
            support properties and businesses with direct, professional
            signage services.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Our Services" title="What We Do" align="left" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = icons[service.icon];
              return (
                <div
                  key={service.slug}
                  className="flex flex-col gap-4 rounded-xl border border-border bg-bg-soft p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="flex items-center justify-center h-12 w-12 rounded-lg bg-navy text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-navy">{service.title}</h3>
                  <p className="text-sm text-text/65 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <Button href="/contact" variant="secondary" className="w-full text-xs mt-2">
                    Request Quote
                  </Button>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-navy">
        <Container className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Need Something Different?
          </h2>
          <p className="text-white/75 text-base leading-relaxed">
            Send us your signage requirements and our team can discuss a
            custom solution.
          </p>
          <Button href="/contact" variant="primary">
            Contact Our Team
          </Button>
        </Container>
      </section>
    </>
  );
}
