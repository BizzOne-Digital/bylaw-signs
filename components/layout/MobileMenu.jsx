"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { mainNav, companyInfo } from "@/data/navigation";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";

export default function MobileMenu({ open, onClose }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const original = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = original;
    };
  }, [open]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed left-0 top-0 z-[100] h-[100dvh] w-[100dvw] bg-dark-navy/70 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed right-0 top-0 z-[110] flex h-[100dvh] w-[85vw] max-w-xs flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between h-20 container-px border-b border-border shrink-0 bg-white">
          <Logo />
          <button aria-label="Close menu" onClick={onClose} className="p-2 text-navy">
            <X size={26} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col container-px py-6 gap-1 bg-white" aria-label="Mobile navigation">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`text-lg font-bold py-4 border-b border-border ${
                  active ? "text-red" : "text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto container-px py-6 flex flex-col gap-4 border-t border-border bg-white shrink-0">
          <a
            href={companyInfo.phoneHref}
            className="flex items-center gap-2 text-navy font-semibold"
          >
            <Phone size={18} aria-hidden="true" />
            {companyInfo.phone}
          </a>
          <Button href="/contact" variant="primary" className="w-full">
            Get a Quote
          </Button>
        </div>
      </div>
    </>
  );
}
