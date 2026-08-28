"use client";

import { motion } from "framer-motion";
import { ParkingSquare, Home, FlameKindling, ShieldAlert, Building2, PenTool, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const items = [
  {
    icon: ParkingSquare,
    title: "Parking Signs",
    description: "No parking, reserved and visitor parking signage.",
    href: "/shop?category=Parking",
  },
  {
    icon: Home,
    title: "Private Property Signs",
    description: "Protect boundaries and enforce access rules.",
    href: "/shop?category=Private+Property",
  },
  {
    icon: FlameKindling,
    title: "Fire Route Signs",
    description: "Keep fire access lanes clear and compliant.",
    href: "/shop?category=Fire+Route",
  },
  {
    icon: ShieldAlert,
    title: "Safety & Compliance Signs",
    description: "Speed limits, safety notices and more.",
    href: "/shop?category=Safety",
  },
  {
    icon: Building2,
    title: "Property Management Signs",
    description: "Signage built for managed properties.",
    href: "/shop?category=Property+Management",
  },
  {
    icon: PenTool,
    title: "Custom Signs",
    description: "Your wording, size and layout, built to order.",
    href: "/shop?category=Custom+Signs",
  },
];

export default function Categories() {
  return (
    <section className="py-20 bg-white">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Product Categories"
          title="Find the Right Sign for Your Property"
          description="Professional signage solutions designed for properties, businesses and managed communities."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group flex flex-col gap-4 rounded-xl border border-border bg-bg-soft p-6 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <span className="flex items-center justify-center h-12 w-12 rounded-lg bg-navy text-white group-hover:bg-red transition-colors duration-300">
                <item.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-navy">{item.title}</h3>
              <p className="text-sm text-text/65 leading-relaxed">{item.description}</p>
              <span className="mt-auto flex items-center gap-2 text-sm font-bold text-red">
                Explore
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
