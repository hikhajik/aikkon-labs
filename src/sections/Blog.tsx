"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { DetailRevealPanel } from "@/components/DetailRevealPanel";
import { blogPosts } from "@/lib/data";
import { interactiveDetails } from "@/lib/interactiveContent";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const blogKeys: Record<string, string> = {
  "The Agentic Enterprise: Beyond Chatbots": "blog-agentic-enterprise",
  "RAG at Scale: Lessons from 50 Production Deployments": "blog-rag-at-scale",
  "Building AI Products Your CFO Will Fund": "blog-ai-products-cfo",
};

export function Blog() {
  const [activeKey, setActiveKey] = useState<string | null>(blogKeys[blogPosts[0].title]);

  const activeDetail = activeKey ? interactiveDetails[activeKey] : null;

  return (
    <section
      id="insights"
      className="section-padding relative bg-white/[0.02]"
      aria-labelledby="insights-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Insights"
          title="Thought Leadership"
          description="Click an article to preview key takeaways and topics covered."
        />

        <motion.div
          className="grid md:grid-cols-3 gap-6 md:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {blogPosts.map((post) => {
            const key = blogKeys[post.title];
            const isActive = activeKey === key;
            return (
              <motion.button
                key={post.title}
                type="button"
                variants={fadeInUp}
                onClick={() => setActiveKey(key)}
                aria-pressed={isActive}
                className={cn(
                  "group text-left glass rounded-2xl overflow-hidden transition-all w-full",
                  isActive ? "border-primary/40 shadow-neon" : "hover:border-primary/30"
                )}
              >
                <div className="h-40 bg-gradient-to-br from-primary/25 via-secondary/15 to-accent/10 relative">
                  <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full glass text-secondary">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-muted mb-3">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <time dateTime={post.date}>{post.date}</time>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{post.title}</h3>
                  <p className="text-muted text-sm leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  <span className="text-xs text-secondary mt-3 inline-block">
                    Click to read preview →
                  </span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="mt-8">
          <DetailRevealPanel detail={activeDetail} />
        </div>
      </div>
    </section>
  );
}
