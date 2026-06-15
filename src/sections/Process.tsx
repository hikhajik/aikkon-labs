"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { processSteps } from "@/lib/data";
import { getDetailKey, interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Process() {
  const [activeKey, setActiveKey] = useState<string | null>(
    getDetailKey("process", processSteps[0].title)
  );

  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;

  return (
    <section
      id="process"
      className="section-padding relative bg-white/[0.02]"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="How We Work"
          title="From Vision to Production"
          description="Click each phase to see deliverables, activities, and typical duration."
        />

        <motion.ol
          className="relative"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div
            className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-30"
            aria-hidden="true"
          />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {processSteps.map((step) => {
              const key = getDetailKey("process", step.title);
              const isActive = activeKey === key;
              return (
                <motion.li key={step.title} variants={fadeInUp}>
                  <button
                    type="button"
                    onClick={() => setActiveKey(key)}
                    aria-pressed={isActive}
                    aria-controls="process-detail-panel"
                    className={cn(
                      "w-full text-left glass rounded-2xl p-6 h-full transition-all duration-300",
                      isActive
                        ? "border-primary/40 shadow-neon glass-strong"
                        : "hover:border-primary/30"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl font-bold text-gradient">{step.step}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted text-sm leading-relaxed line-clamp-3">
                      {step.description}
                    </p>
                  </button>
                </motion.li>
              );
            })}
          </div>
        </motion.ol>

        <div id="process-detail-panel" className="mt-8">
          <DetailRevealPanel detail={activeDetail} />
        </div>
      </div>
    </section>
  );
}
