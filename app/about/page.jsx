import Image from "next/image";
import { ShieldCheck, Eye, Clock, Users, BookOpen, Handshake } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "About Us",
  description:
    "Learn about BYLAW SIGNS — 15+ years of signage industry experience, direct customer service and quality bylaw, parking and property signs.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: ShieldCheck, title: "Quality", text: "Durable materials and consistent finishing on every sign we produce." },
  { icon: Eye, title: "Transparency", text: "Clear communication about timelines, wording and requirements." },
  { icon: Clock, title: "Reliability", text: "Dependable service you can count on for every order." },
  { icon: Users, title: "Customer Relationships", text: "Direct, ongoing relationships instead of one-off transactions." },
  { icon: BookOpen, title: "Industry Knowledge", text: "15+ years of hands-on signage and property experience." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-bg-light-blue py-16 lg:py-20">
        <Container className="flex flex-col gap-6 max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-red">
            About Bylaw Signs
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy tracking-tight leading-tight">
            Built on Experience. Focused on Direct Service.
          </h1>
          <p className="text-base sm:text-lg text-text/70 leading-relaxed">
            Over 15 years of signage industry experience, backed by a direct,
            customer-first approach to every order.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/about2.png"
              alt="Modern commercial property representing BYLAW SIGNS' client base"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="text-3xl font-extrabold text-navy tracking-tight">Our Story</h2>
            <p className="text-base text-text/70 leading-relaxed">
              With over 15 years of industry experience, we have watched the
              signage industry and customer expectations evolve. Businesses
              now have more opportunities to work directly with suppliers
              rather than relying solely on traditional third-party channels.
            </p>
            <p className="text-base text-text/70 leading-relaxed">
              BYLAW SIGNS was built around that shift. We focus on reducing
              unnecessary dependence on third parties by delivering quality
              products, professional service, transparent communication and
              direct customer relationships — every step of the way.
            </p>
            <p className="text-base text-text/70 leading-relaxed">
              As part of that focus, we continue to strengthen our online
              presence so property managers, businesses and organizations can
              reach us directly, browse our signage options and get clear,
              customer-focused service without unnecessary delays.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-navy">
        <Container className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
          <Handshake size={36} className="text-white" aria-hidden="true" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Mission
          </h2>
          <p className="text-white/75 text-lg leading-relaxed">
            Make professional signage simple, direct and dependable.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="What Guides Us" title="Our Values" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col gap-3">
                <span className="flex items-center justify-center h-12 w-12 rounded-lg bg-bg-light-blue text-navy">
                  <value.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-navy">{value.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-bg-soft">
        <Container className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="flex flex-col gap-5">
            <h2 className="text-3xl font-extrabold text-navy tracking-tight">
              Why Direct Matters
            </h2>
            <p className="text-base text-text/70 leading-relaxed">
              Working directly with a signage provider means faster
              communication, clearer expectations and a single point of
              contact from your first enquiry to your finished sign.
            </p>
            <p className="text-base text-text/70 leading-relaxed">
              There are no call centres and no unnecessary middle steps —
              just direct access to our team when you need it.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/about3.png"
              alt="Apartment building property served by BYLAW SIGNS"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-20 bg-dark-navy">
        <Container className="flex flex-col items-center text-center gap-6 max-w-xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Speak With Our Team
          </h2>
          <p className="text-white/70 text-base leading-relaxed">
            Have a question about your property or an upcoming project?
            Reach out and we&apos;ll help you find the right solution.
          </p>
          <Button href="/contact" variant="primary">
            Contact Us
          </Button>
        </Container>
      </section>
    </>
  );
}
