"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Settings, BadgeCheck, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const items = [
  {
    icon: ShieldCheck,
    title: "Durable Materials",
    text: "Professional-grade materials selected for long-term indoor and outdoor use.",
  },
  {
    icon: Settings,
    title: "Custom Solutions",
    text: "Custom wording, dimensions and sign configurations for different properties.",
  },
  {
    icon: BadgeCheck,
    title: "Industry Experience",
    text: "Over 15 years of industry knowledge and signage experience.",
  },
  {
    icon: Users,
    title: "Direct Customer Service",
    text: "Work directly with our team without unnecessary third-party complications.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-navy">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Why Bylaw Signs"
          title="Why Choose Bylaw Signs?"
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col gap-4 pt-6 border-t-2 border-red"
            >
              <item.icon size={30} className="text-white" aria-hidden="true" />
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm text-white/65 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
