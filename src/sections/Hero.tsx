"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { floatingCards, trustedBy, heroStats } from "@/lib/data";
import { getDetailKey, interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const heroCardKeys: Record<string, string> = {
  "LLM Apps": "hero-llm-apps",
  "RAG Pipeline": "hero-rag-pipeline",
  "Agent Mesh": "hero-agent-mesh",
  "AI Copilot": "hero-ai-copilot",
};

const heroStatKeys: Record<string, string> = {
  "Enterprise-ready": "hero-enterprise-ready",
  "SOC 2 aligned": "hero-soc-2-aligned",
  "Deploy anywhere": "hero-deploy-anywhere",
};

const trustKeys: Record<string, string> = {
  "Fortune 500": "hero-fortune-500",
  "Global Banks": "hero-global-banks",
  "Health Systems": "hero-health-systems",
  "Retail Leaders": "hero-retail-leaders",
  "Defense Tech": "hero-defense-tech",
  "SaaS Unicorns": "hero-saas-unicorns",
};

export function Hero() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(124,58,237,0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(6,182,212,0.12) 0%, transparent 40%),
            radial-gradient(circle at 60% 80%, rgba(34,197,94,0.08) 0%, transparent 40%)
          `,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-secondary font-medium">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                Enterprise AI Product Studio
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6"
            >
              Building Enterprise AI Products for the{" "}
              <span className="text-gradient">Future</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-muted leading-relaxed max-w-xl mb-8"
            >
              Aikkon Labs designs, engineers, and deploys production-grade
              generative AI, agentic systems, and intelligent automation — plus
              custom AI products built entirely on your request.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mb-8">
              <a
                href="/request-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary font-semibold text-white hover:shadow-neon transition-all hover:scale-[1.02]"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass font-semibold text-foreground hover:border-primary/40 transition-all"
              >
                <Play className="w-4 h-4 text-secondary" aria-hidden="true" />
                Explore Solutions
              </a>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 mb-6">
              {heroStats.map(({ icon: Icon, label }) => {
                const key = heroStatKeys[label];
                const isActive = activeKey === key;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveKey(key)}
                    aria-pressed={isActive}
                    className={cn(
                      "inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg transition-all",
                      isActive
                        ? "glass-strong border-primary/40 text-foreground"
                        : "glass text-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="w-4 h-4 text-accent" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-xs text-muted uppercase tracking-widest mb-3">
                Trusted by enterprises worldwide — click to learn more
              </p>
              <div className="flex flex-wrap gap-3">
                {trustedBy.map((name) => {
                  const key = trustKeys[name];
                  const isActive = activeKey === key;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setActiveKey(key)}
                      aria-pressed={isActive}
                      className={cn(
                        "text-xs sm:text-sm px-3 py-1.5 rounded-md font-medium transition-all",
                        isActive
                          ? "glass-strong border-primary/40 text-foreground"
                          : "text-muted/80 glass hover:text-foreground"
                      )}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <div className="mt-6 max-w-xl">
              <DetailRevealPanel
                detail={activeDetail}
                onClose={() => setActiveKey(null)}
              />
            </div>
          </motion.div>

          <div className="relative h-[400px] sm:h-[500px] hidden lg:block">
            {floatingCards.map((card, i) => {
              const Icon = card.icon;
              const key = heroCardKeys[card.label];
              const isActive = activeKey === key;
              const positions = [
                "top-8 left-4",
                "top-24 right-0",
                "bottom-32 left-8",
                "bottom-12 right-12",
              ];
              return (
                <motion.button
                  key={card.label}
                  type="button"
                  onClick={() => setActiveKey(key)}
                  aria-pressed={isActive}
                  className={cn(
                    `absolute ${positions[i]} rounded-2xl p-4 w-44 text-left transition-all`,
                    isActive
                      ? "glass-strong border-primary/50 shadow-neon scale-105"
                      : "glass-strong shadow-neon hover:border-primary/30"
                  )}
                  style={{ animation: `float 6s ease-in-out ${card.delay}s infinite` }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + card.delay, duration: 0.5 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-secondary" />
                  </div>
                  <p className="font-semibold text-sm">{card.label}</p>
                  <p className="text-xs text-muted mt-1">Click for info</p>
                </motion.button>
              );
            })}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-primary/20 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/20 blur-2xl glow-primary pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
