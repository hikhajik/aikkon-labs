"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { industries } from "@/lib/data";
import { getDetailKey, interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="industries"
      className="section-padding relative"
      aria-labelledby="industries-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Industries"
          title="AI Solutions Across Sectors"
          description="Click an industry to view solutions, capabilities, and proven outcomes for your sector."
        />

        <motion.div
          className="grid lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="lg:col-span-1 flex flex-col gap-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              const isActive = active === index;
              return (
                <motion.button
                  key={industry.name}
                  variants={fadeInUp}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`text-left p-4 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "glass-strong border-primary/40 shadow-neon"
                      : "glass hover:bg-white/[0.06]"
                  }`}
                  aria-pressed={isActive}
                  aria-controls="industry-panel"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-gradient-to-br from-primary to-secondary"
                          : "bg-white/5"
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-muted"}`} />
                    </div>
                    <div>
                      <p className="font-semibold">{industry.name}</p>
                      <p className="text-xs text-muted">{industry.stat}</p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            id="industry-panel"
            className="lg:col-span-2 rounded-2xl glass-strong p-8 md:p-10 min-h-[320px] flex flex-col justify-center relative overflow-hidden"
            layout
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {(() => {
                  const industry = industries[active];
                  const Icon = industry.icon;
                  const extra = interactiveDetails[getDetailKey("industry", industry.name)];
                  return (
                    <>
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mb-6">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>
                      <h3 className="text-3xl font-bold mb-4">{industry.name}</h3>
                      <p className="text-muted text-lg leading-relaxed mb-4 max-w-xl">
                        {extra?.description ?? industry.description}
                      </p>
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
                        <span className="text-accent font-semibold text-sm">
                          {industry.stat}
                        </span>
                      </div>
                      {extra?.bullets && (
                        <ul className="space-y-2" role="list">
                          {extra.bullets.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-muted"
                            >
                              <span className="text-secondary font-bold" aria-hidden="true">
                                →
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
            <div
              className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
