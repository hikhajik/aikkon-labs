"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { products } from "@/lib/data";
import { getDetailKey, interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Products() {
  const [activeKey, setActiveKey] = useState<string | null>(
    getDetailKey("product", products[0].name)
  );

  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;

  return (
    <section
      id="products"
      className="section-padding relative bg-white/[0.02]"
      aria-labelledby="products-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Our Platform"
          title="AI Products That Ship"
          description="Click a product to view features, use cases, and platform capabilities."
        />

        <motion.div
          className="flex flex-wrap gap-3 mb-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map((product) => {
            const key = getDetailKey("product", product.name);
            const isActive = activeKey === key;
            return (
              <motion.button
                key={product.name}
                type="button"
                variants={fadeInUp}
                onClick={() => setActiveKey(key)}
                aria-pressed={isActive}
                className={cn(
                  "px-5 py-2.5 rounded-lg text-sm font-medium transition-all",
                  isActive
                    ? "bg-gradient-to-r from-primary/30 to-secondary/20 border border-primary/50 text-foreground shadow-neon"
                    : "glass text-muted hover:text-foreground"
                )}
              >
                {product.name}
              </motion.button>
            );
          })}
        </motion.div>

        <div id="product-detail-panel" className="mb-10">
          <DetailRevealPanel detail={activeDetail} />
        </div>

        <motion.div
          className="space-y-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {products.map((product, index) => {
            const key = getDetailKey("product", product.name);
            return (
              <motion.article
                key={product.name}
                variants={fadeInUp}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <span className="text-xs font-semibold text-secondary uppercase tracking-widest">
                    {product.tagline}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 mt-2">{product.name}</h3>
                  <p className="text-muted leading-relaxed mb-5 max-w-lg">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveKey(key)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-foreground transition-colors"
                    >
                      View details
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <Link
                      href={`/request-demo?course=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass text-sm font-semibold hover:border-primary/40"
                    >
                      Request demo
                    </Link>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveKey(key)}
                  className={`relative rounded-2xl overflow-hidden aspect-[16/10] bg-gradient-to-br ${product.gradient} glass border border-white/10 text-left w-full hover:border-primary/40 transition-all ${index % 2 === 1 ? "lg:order-1" : ""}`}
                  aria-label={`View ${product.name} details`}
                >
                  <div className="absolute inset-4 rounded-xl bg-background/80 backdrop-blur border border-white/10 p-4 flex flex-col pointer-events-none">
                    <div className="flex gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-primary/60" />
                      <div className="w-3 h-3 rounded-full bg-secondary/60" />
                      <div className="w-3 h-3 rounded-full bg-accent/60" />
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <span className="text-xs text-muted font-mono">
                        {product.name} — Click for details
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
