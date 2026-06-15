"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { services } from "@/lib/data";
import { getDetailKey, interactiveDetails } from "@/lib/interactiveContent";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Services() {
  const [activeKey, setActiveKey] = useState<string | null>(
    getDetailKey("service", services[0].title)
  );

  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;

  return (
    <section
      id="services"
      className="section-padding relative"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="What We Do"
          title="AI Services Built for Scale"
          description="Click any service to view capabilities, deliverables, and typical engagement timelines."
        />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            const key = getDetailKey("service", service.title);
            const isActive = activeKey === key;
            return (
              <motion.button
                key={service.title}
                type="button"
                variants={fadeInUp}
                onClick={() => setActiveKey(key)}
                aria-pressed={isActive}
                aria-controls="service-detail-panel"
                className={cn(
                  "group relative rounded-2xl p-6 text-left transition-all duration-300 w-full",
                  isActive
                    ? "glass-strong border-primary/40 shadow-neon"
                    : "glass hover:bg-white/[0.06]"
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/25 to-secondary/25 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-secondary" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed line-clamp-2">
                  {service.description}
                </p>
                <span className="text-xs text-secondary mt-3 inline-block opacity-0 group-hover:opacity-100 transition-opacity">
                  Click for details →
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        <div id="service-detail-panel" className="mt-8">
          <DetailRevealPanel detail={activeDetail} />
        </div>
      </div>
    </section>
  );
}
