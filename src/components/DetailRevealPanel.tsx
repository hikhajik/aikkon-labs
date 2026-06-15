"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export interface DetailInfo {
  title: string;
  subtitle?: string;
  description: string;
  bullets?: string[];
  highlight?: string;
}

interface DetailRevealPanelProps {
  detail: DetailInfo | null;
  onClose?: () => void;
  className?: string;
}

export function DetailRevealPanel({
  detail,
  onClose,
  className = "",
}: DetailRevealPanelProps) {
  return (
    <AnimatePresence mode="wait">
      {detail && (
        <motion.div
          key={detail.title}
          role="region"
          aria-live="polite"
          aria-label={`Details for ${detail.title}`}
          className={`glass-strong rounded-2xl border border-primary/30 p-6 md:p-8 ${className}`}
          initial={{ opacity: 0, y: 12, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              {detail.subtitle && (
                <p className="text-xs font-semibold text-secondary uppercase tracking-widest mb-1">
                  {detail.subtitle}
                </p>
              )}
              <h3 className="text-xl md:text-2xl font-bold text-foreground">
                {detail.title}
              </h3>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg glass text-muted hover:text-foreground shrink-0"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="text-muted leading-relaxed mb-4">{detail.description}</p>

          {detail.highlight && (
            <p className="inline-block text-sm font-semibold text-accent px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 mb-4">
              {detail.highlight}
            </p>
          )}

          {detail.bullets && detail.bullets.length > 0 && (
            <ul className="space-y-2 mt-4" role="list">
              {detail.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-muted"
                >
                  <span className="text-secondary font-bold mt-0.5" aria-hidden="true">
                    →
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
