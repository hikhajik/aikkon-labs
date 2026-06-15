"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { testimonials } from "@/lib/data";
import { interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const testimonialKeys: Record<string, string> = {
  "Sarah Chen": "testimonial-sarah-chen",
  "James Okonkwo": "testimonial-james-okonkwo",
  "Elena Vasquez": "testimonial-elena-vasquez",
};

export function Testimonials() {
  const [activeKey, setActiveKey] = useState<string | null>(
    testimonialKeys[testimonials[0].author]
  );

  const active = testimonials.find((t) => testimonialKeys[t.author] === activeKey);
  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;

  return (
    <section
      className="section-padding relative bg-white/[0.02]"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Client Voices"
          title="Trusted by Industry Leaders"
          description="Click a testimonial to read the full client story and outcomes."
        />

        <motion.div
          className="grid md:grid-cols-3 gap-6 md:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {testimonials.map((t) => {
            const key = testimonialKeys[t.author];
            const isActive = activeKey === key;
            return (
              <motion.button
                key={t.author}
                type="button"
                variants={fadeInUp}
                onClick={() => setActiveKey(key)}
                aria-pressed={isActive}
                className={cn(
                  "text-left glass rounded-2xl p-6 md:p-8 transition-all w-full",
                  isActive ? "border-primary/40 shadow-neon" : "hover:border-primary/30"
                )}
              >
                <Quote className="w-10 h-10 text-primary/30 mb-4" aria-hidden="true" />
                <p className="text-foreground leading-relaxed mb-6 text-base line-clamp-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-semibold text-foreground">{t.author}</p>
                <p className="text-sm text-muted">
                  {t.role}, {t.company}
                </p>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="mt-8">
          <DetailRevealPanel detail={activeDetail} />
          {active && (
            <motion.blockquote
              className="mt-4 glass rounded-xl p-6 text-muted text-sm leading-relaxed italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              &ldquo;{active.quote}&rdquo;
              <footer className="mt-3 not-italic text-foreground font-medium text-xs">
                — {active.author}, {active.role}
              </footer>
            </motion.blockquote>
          )}
        </div>
      </div>
    </section>
  );
}
