"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { mainNav } from "@/data/navigation";
import MobileMenu from "@/components/layout/MobileMenu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur shadow-[0_2px_16px_rgba(11,43,103,0.08)]"
          : "bg-white/80 backdrop-blur"
      }`}
    >
      <Container className="flex items-center justify-between h-20">
        <Link href="/" aria-label="BYLAW SIGNS Home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-semibold tracking-wide uppercase pb-1 transition-colors ${
                  active ? "text-red" : "text-navy hover:text-red"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 bg-red transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            aria-label="Search"
            className="p-2 rounded-md text-navy hover:text-red transition-colors"
          >
            <Search size={20} aria-hidden="true" />
          </button>
          <Button href="/contact" variant="primary" className="text-xs">
            Get a Quote
          </Button>
        </div>

        <button
          className="lg:hidden p-2 text-navy"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={26} aria-hidden="true" />
        </button>
      </Container>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
