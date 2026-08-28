import { Suspense } from "react";
import { Phone, Mail, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import QuoteForm from "@/components/forms/QuoteForm";
import { companyInfo } from "@/data/navigation";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with BYLAW SIGNS for a quote on bylaw, parking, private property and custom signage.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-bg-light-blue py-16 lg:py-20">
        <Container className="flex flex-col gap-6 max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-red">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy tracking-tight leading-tight">
            Let&apos;s Talk About Your Signage Needs
          </h1>
          <p className="text-base sm:text-lg text-text/70 leading-relaxed">
            Tell us about your property and signage requirements and our
            team will follow up directly with a quote.
          </p>
        </Container>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <Container className="grid lg:grid-cols-3 gap-14">
          <div className="flex flex-col gap-8">
            <h2 className="text-xl font-bold text-navy">Contact Information</h2>

            <a
              href={companyInfo.phoneHref}
              className="flex items-start gap-4 group"
            >
              <span className="flex items-center justify-center h-11 w-11 rounded-lg bg-bg-light-blue text-navy shrink-0">
                <Phone size={18} aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-text/60">Phone</span>
                <span className="text-base font-semibold text-navy group-hover:text-red transition-colors">
                  {companyInfo.phone}
                </span>
              </span>
            </a>

            <a href={companyInfo.emailHref} className="flex items-start gap-4 group">
              <span className="flex items-center justify-center h-11 w-11 rounded-lg bg-bg-light-blue text-navy shrink-0">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-text/60">Email</span>
                <span className="text-base font-semibold text-navy group-hover:text-red transition-colors break-all">
                  {companyInfo.email}
                </span>
              </span>
            </a>

            <div className="flex items-start gap-4">
              <span className="flex items-center justify-center h-11 w-11 rounded-lg bg-bg-light-blue text-navy shrink-0">
                <Clock size={18} aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-text/60">Response Time</span>
                <span className="text-base font-semibold text-navy">
                  We reply directly, as soon as possible
                </span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-2 bg-bg-soft border border-border rounded-2xl p-6 sm:p-10">
            <Suspense fallback={null}>
              <QuoteForm />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
