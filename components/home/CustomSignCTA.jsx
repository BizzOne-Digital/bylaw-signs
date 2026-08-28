"use client";

import { motion } from "framer-motion";
import { PenTool } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CustomSignCTA() {
  return (
    <section className="py-20 bg-bg-light-blue relative overflow-hidden">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative rounded-2xl bg-navy overflow-hidden px-8 py-14 sm:px-16 sm:py-16 flex flex-col lg:flex-row items-center justify-between gap-10"
        >
          <div className="flex flex-col gap-5 max-w-xl">
            <span className="flex items-center justify-center h-12 w-12 rounded-lg bg-red text-white">
              <PenTool size={22} aria-hidden="true" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Need a Custom Sign?
            </h2>
            <p className="text-white/75 text-base leading-relaxed">
              Tell us the size, wording, colour and quantity you need and our
              team will help you create the right signage solution.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/contact" variant="primary">
                Request Custom Sign
              </Button>
              <Button href="/contact" variant="outlineWhite">
                Contact Us
              </Button>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center shrink-0">
            <div className="w-48 h-60 bg-white rounded-lg border-4 border-white shadow-2xl flex flex-col items-center justify-center rotate-3">
              <div className="bg-navy text-white text-xs font-extrabold uppercase text-center py-1.5 w-full">
                Notice
              </div>
              <p className="text-navy font-extrabold text-center mt-6 px-3 text-sm leading-snug">
                YOUR CUSTOM
                <br />
                MESSAGE HERE
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
