"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { caseStudies } from "@/lib/data";
import { getDetailKey, interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function CaseStudies() {
  const [activeKey, setActiveKey] = useState<string | null>(
    getDetailKey("case", caseStudies[0].client)
  );

  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;
  const activeStudy = caseStudies.find(
    (s) => getDetailKey("case", s.client) === activeKey
  );

  return (
    <section
      id="case-studies"
      className="section-padding relative"
      aria-labelledby="case-studies-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Proven Results"
          title="Enterprise Case Studies"
          description="Click a case study for the full problem, solution, and impact breakdown."
        />

        <motion.div
          className="grid lg:grid-cols-3 gap-6 md:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {caseStudies.map((study) => {
            const key = getDetailKey("case", study.client);
            const isActive = activeKey === key;
            return (
              <motion.button
                key={study.client}
                type="button"
                variants={fadeInUp}
                onClick={() => setActiveKey(key)}
                aria-pressed={isActive}
                className={cn(
                  "text-left glass rounded-2xl p-6 md:p-8 flex flex-col transition-all w-full h-full",
                  isActive
                    ? "border-primary/40 shadow-neon glass-strong"
                    : "hover:border-primary/30"
                )}
              >
                <span className="text-xs font-semibold text-secondary uppercase tracking-wider mb-4">
                  {study.industry}
                </span>
                <h3 className="text-xl font-bold mb-3">{study.client}</h3>
                <p className="text-muted text-sm line-clamp-2 flex-1">{study.problem}</p>
                <span className="text-xs text-secondary mt-4">Click for full story →</span>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="mt-8 space-y-6">
          <DetailRevealPanel detail={activeDetail} />
          {activeStudy && (
            <motion.div
              key={activeStudy.client}
              className="glass rounded-2xl p-6 md:p-8 grid md:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div>
                <p className="text-xs font-semibold text-muted uppercase mb-2">Problem</p>
                <p className="text-sm text-muted leading-relaxed">{activeStudy.problem}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted uppercase mb-2">Solution</p>
                <p className="text-sm text-muted leading-relaxed">{activeStudy.solution}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-accent uppercase mb-2">Impact</p>
                <p className="text-sm text-foreground font-medium leading-relaxed">
                  {activeStudy.impact}
                </p>
                <ul className="flex flex-wrap gap-2 mt-3" role="list">
                  {activeStudy.metrics.map((m) => (
                    <li
                      key={m}
                      className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
