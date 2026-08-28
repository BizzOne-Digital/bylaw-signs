"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Leaf, Headset } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    text: "Built to Last",
  },
  {
    icon: Leaf,
    title: "Proudly Canadian",
    text: "Local & Trusted",
  },
  {
    icon: Headset,
    title: "Direct Support",
    text: "Real People, Real Help",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[85vh] lg:min-h-[92vh] flex items-center">
      <Image
        src="/hero.png"
        alt="Professionally installed bylaw and compliance signs at a managed property"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-navy/90 via-dark-navy/70 to-dark-navy/30" />

      <Container className="relative py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-6 max-w-2xl"
        >
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-8 bg-red" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-red">
              Quality Signs. Clear Communication.
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-white">
            Professional Bylaw &amp; Compliance Signs
          </h1>

          <p className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
            With over 15 years of industry experience, we provide durable,
            professional signage and direct customer service for property
            managers, businesses, commercial properties and organizations.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="/shop" variant="primary">
              Shop Signs
            </Button>
            <Button href="/contact" variant="outlineWhite">
              Get a Quote
            </Button>
          </div>

          <div className="flex flex-wrap gap-8 pt-8">
            {trustPoints.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-white/10 text-white border border-white/30 shrink-0">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-bold text-white">{title}</span>
                  <span className="text-xs text-white/65">{text}</span>
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
