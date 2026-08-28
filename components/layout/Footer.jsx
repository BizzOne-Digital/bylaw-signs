import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import {
  footerQuickLinks,
  footerProductLinks,
  companyInfo,
} from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-dark-navy text-white/80">
      <Container className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4 lg:col-span-1">
          <Logo light />
          <p className="text-sm leading-relaxed text-white/60 max-w-xs">
            Professional bylaw, parking, property and compliance signage
            backed by over 15 years of industry experience.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3">
            {footerQuickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/60 hover:text-red transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
            Products
          </h3>
          <ul className="flex flex-col gap-3">
            {footerProductLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/60 hover:text-red transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-1">
            Contact
          </h3>
          <a
            href={companyInfo.phoneHref}
            className="flex items-center gap-2 text-sm text-white/60 hover:text-red transition-colors"
          >
            <Phone size={16} aria-hidden="true" />
            {companyInfo.phone}
          </a>
          <a
            href={companyInfo.emailHref}
            className="flex items-center gap-2 text-sm text-white/60 hover:text-red transition-colors break-all"
          >
            <Mail size={16} aria-hidden="true" />
            {companyInfo.email}
          </a>
          <Button href="/contact" variant="primary" className="mt-2 w-fit">
            Request a Quote
          </Button>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>&copy; 2026 BYLAW SIGNS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
