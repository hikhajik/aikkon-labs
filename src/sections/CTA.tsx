"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section
      id="cta"
      className="section-padding relative"
      aria-labelledby="cta-heading"
    >
      <motion.div
        className="max-w-5xl mx-auto relative rounded-3xl overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/15"
          aria-hidden="true"
        />
        <div className="absolute inset-0 backdrop-blur-3xl" aria-hidden="true" />
        <div
          className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-secondary/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative glass-strong rounded-3xl p-10 md:p-16 text-center border border-white/10">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-6 mx-auto"
          >
            <Sparkles className="w-7 h-7 text-white" aria-hidden="true" />
          </motion.div>

          <h2
            id="cta-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Transform Your Business with AI
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
            Schedule a strategy session with our enterprise AI architects — or
            tell us your product idea and we&apos;ll build a custom AI solution for you.
          </p>
          <p className="text-sm text-secondary max-w-xl mx-auto mb-8">
            Platform products · Trainings · Bespoke AI builds on request
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-demo?enquiry=custom-ai-product"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary font-semibold text-white hover:shadow-neon transition-all hover:scale-[1.02]"
            >
              Build On Your Request
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="#tech-stack"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass font-semibold hover:border-secondary/40 transition-all"
            >
              View Trainings
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
