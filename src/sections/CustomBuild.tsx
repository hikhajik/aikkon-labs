"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Hammer, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { customBuildFeatures } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function CustomBuild() {
  return (
    <section
      id="custom-build"
      className="section-padding relative overflow-hidden"
      aria-labelledby="custom-build-heading"
    >
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeader
              eyebrow="Bespoke Engineering"
              title="We Build AI Products On Your Request"
              description="Have a unique idea? Tell us what you need — Aikkon Labs designs and ships custom AI products from scratch, aligned to your business goals, tech stack, and timeline."
              align="left"
            />

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link
                href="/request-demo?enquiry=custom-ai-product"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary font-semibold text-white hover:shadow-neon transition-all hover:scale-[1.02]"
              >
                Request a Custom Build
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="#process"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass font-semibold hover:border-primary/40 transition-all"
              >
                See Our Process
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="glass-strong rounded-2xl p-8 md:p-10 border border-primary/20 relative"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Hammer className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <p className="font-bold text-lg">Custom AI Product Studio</p>
                <p className="text-sm text-muted">Built for your requirements</p>
              </div>
            </div>

            <div className="space-y-6">
              {customBuildFeatures.map((feature, i) => (
                <motion.div key={feature.title} variants={fadeInUp}>
                  <div className="flex gap-3">
                    <Sparkles
                      className="w-5 h-5 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                  {i < customBuildFeatures.length - 1 && (
                    <div className="mt-6 h-px bg-white/5" aria-hidden="true" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
