"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { demoEnquiryOptions } from "@/lib/data";
import { fadeInUp } from "@/lib/animations";

interface DemoRequestFormProps {
  defaultEnquiry?: string;
  courseName?: string;
}

export function DemoRequestForm({ defaultEnquiry, courseName }: DemoRequestFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const initialEnquiry =
    defaultEnquiry ??
    (courseName
      ? demoEnquiryOptions.find((o) => o.label.includes(courseName))?.value ?? ""
      : "");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        className="glass-strong rounded-2xl p-10 md:p-14 text-center max-w-lg mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-6" aria-hidden="true" />
        <h2 className="text-2xl font-bold mb-3">Request Received</h2>
        <p className="text-muted mb-8">
          Our team will contact you within 1 business day to schedule your demo.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to homepage
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="glass-strong rounded-2xl p-8 md:p-10 border border-white/10 max-w-xl mx-auto"
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      aria-label="Request demo form"
    >
      {courseName && (
        <p className="text-sm text-secondary font-medium mb-6 px-4 py-2 rounded-lg glass inline-block">
          Training: <span className="text-foreground">{courseName}</span>
        </p>
      )}

      <div className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="w-full px-4 py-3 rounded-xl glass text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
            Phone Number <span className="text-primary">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            className="w-full px-4 py-3 rounded-xl glass text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div>
          <label htmlFor="enquiry" className="block text-sm font-medium text-foreground mb-2">
            Enquiry About <span className="text-primary">*</span>
          </label>
          <select
            id="enquiry"
            name="enquiry"
            required
            defaultValue={initialEnquiry}
            className="w-full px-4 py-3 rounded-xl glass text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none cursor-pointer"
          >
            <option value="" disabled className="bg-background">
              Select an option
            </option>
            {demoEnquiryOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-background">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
            Additional Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Team size, timeline, or specific goals..."
            className="w-full px-4 py-3 rounded-xl glass text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary font-semibold text-white hover:shadow-neon transition-all hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Submitting..." : "Submit Request"}
        <Send className="w-4 h-4" aria-hidden="true" />
      </button>

      <p className="text-xs text-muted text-center mt-4">
        By submitting, you agree to be contacted by Aikkon Labs regarding your inquiry.
      </p>
    </motion.form>
  );
}
