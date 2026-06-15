"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { metrics } from "@/lib/data";
import { interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const metricKeys: Record<string, string> = {
  "AI Engineers": "metric-ai-engineers",
  "Enterprise Clients": "metric-enterprise-clients",
  "Client Retention": "metric-client-retention",
  "AI Deployments": "metric-ai-deployments",
};

const highlights = [
  "Dedicated AI product pods with senior engineers",
  "Security-first architecture with enterprise compliance",
  "Proven deployment playbooks across 6 industries",
  "24/7 production support and model observability",
];

export function WhyChooseUs() {
  const [activeKey, setActiveKey] = useState<string | null>("metric-ai-engineers");
  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;

  return (
    <section
      className="section-padding relative overflow-hidden"
      aria-labelledby="why-heading"
    >
      <div className="absolute inset-0 bg-ai-mesh pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <SectionHeader
              eyebrow="Why Aikkon Labs"
              title="The Partner Enterprises Trust"
              description="We don't just build demos — we ship production AI systems that survive audits, scale globally, and deliver ROI your board can measure."
              align="left"
            />
            <motion.ul
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              {highlights.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeInUp}
                  className="flex items-start gap-3 text-muted"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div>
            <p className="text-xs text-muted uppercase tracking-widest mb-4 text-center lg:text-left">
              Click a metric for details
            </p>
            <motion.div
              className="grid grid-cols-2 gap-4 md:gap-6 glass-strong rounded-3xl p-6 md:p-8"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              {metrics.map((metric) => {
                const key = metricKeys[metric.label];
                const isActive = activeKey === key;
                return (
                  <button
                    key={metric.label}
                    type="button"
                    onClick={() => setActiveKey(key)}
                    aria-pressed={isActive}
                    className={cn(
                      "text-center p-4 rounded-xl transition-all",
                      isActive ? "bg-primary/10 border border-primary/30" : "hover:bg-white/5"
                    )}
                  >
                    <div
                      className={cn(
                        "text-3xl sm:text-4xl font-bold mb-1",
                        isActive ? "text-gradient" : "text-foreground"
                      )}
                    >
                      {metric.value}
                      {metric.suffix}
                    </div>
                    <p className="text-muted text-xs sm:text-sm font-medium">{metric.label}</p>
                  </button>
                );
              })}
            </motion.div>
            <div className="mt-6">
              <DetailRevealPanel detail={activeDetail} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
