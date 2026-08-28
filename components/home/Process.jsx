"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  { number: "01", title: "Choose Your Sign", text: "Browse our catalog or tell us what you need." },
  { number: "02", title: "Send Your Requirements", text: "Share size, wording, quantity and material preferences." },
  { number: "03", title: "Receive Your Quote", text: "Our team reviews your request and prepares a quote." },
  { number: "04", title: "Approve & Order", text: "Confirm the details and we get your signs underway." },
];

export default function Process() {
  return (
    <section className="py-20 bg-bg-soft">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="How It Works"
          title="Simple. Direct. Professional."
        />

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          <div
            className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-border"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative flex flex-col gap-3"
            >
              <span className="relative z-10 flex items-center justify-center h-12 w-12 rounded-full bg-navy text-white font-extrabold text-sm">
                {step.number}
              </span>
              <h3 className="text-lg font-bold text-navy">{step.title}</h3>
              <p className="text-sm text-text/65 leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
