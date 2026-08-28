"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const industries = [
  {
    title: "Condominiums",
    image:
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Apartment Buildings",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Commercial Properties",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Property Management Companies",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Parking Facilities",
    image:
      "https://images.unsplash.com/photo-1573599852326-2d4da0bbe613?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Retail Businesses",
    image:
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Offices",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Industrial Properties",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Industries() {
  return (
    <section className="py-20 bg-white">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Signs for Every Property"
          description="From residential condominiums to industrial facilities, we support properties of every type."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {industries.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
            >
              <Image
                src={item.image}
                alt={`${item.title} signage environment`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/85 via-dark-navy/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
                <h3 className="text-white font-bold text-sm leading-tight">
                  {item.title}
                </h3>
                <ArrowRight
                  size={16}
                  className="text-white shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
