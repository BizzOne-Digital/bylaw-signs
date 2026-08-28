"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "100%", label: "Direct Service" },
  { value: "Custom", label: "Sign Solutions" },
  { value: "Canada", label: "Focused" },
];

export default function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <Container className="grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl order-2 lg:order-1"
        >
          <Image
            src="/about1.png"
            alt="Commercial office building representing BYLAW SIGNS clients"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 order-1 lg:order-2"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-red">
            About Bylaw Signs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy leading-tight">
            15+ Years of Industry Experience
          </h2>
          <p className="text-base text-text/70 leading-relaxed">
            With over 15 years of industry experience, we have seen the
            signage industry and customer expectations evolve. Businesses now
            have more opportunities to work directly with suppliers rather
            than relying solely on traditional third-party channels.
          </p>
          <p className="text-base text-text/70 leading-relaxed">
            BYLAW SIGNS is focused on making that process easier by
            delivering quality products, professional service, transparent
            communication and direct customer relationships.
          </p>
          <p className="text-base text-text/70 leading-relaxed">
            Our goal is to provide customers with a straightforward
            experience from initial enquiry to final signage solution.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-2xl font-extrabold text-navy">{stat.value}</span>
                <span className="text-xs text-text/60 uppercase tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <Button href="/about" variant="navy" className="w-fit mt-2">
            About Our Company
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
