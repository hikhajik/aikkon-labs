"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { contactInfo } from "@/lib/data";
import { fadeInUp } from "@/lib/animations";

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding relative"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact Us"
          description="Reach our team in Hyderabad or email us — we respond to enterprise inquiries within one business day."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 border border-white/10"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mb-5">
              <MapPin className="w-6 h-6 text-secondary" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Office Address</h3>
            <p className="text-muted leading-relaxed">{contactInfo.address}</p>
            <p className="text-sm text-muted/80 mt-2">{contactInfo.company}</p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 border border-white/10"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mb-5">
              <Mail className="w-6 h-6 text-secondary" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold mb-3">Email</h3>
            <ul className="space-y-4" role="list">
              {contactInfo.emails.map((item) => (
                <li key={item.address}>
                  <a
                    href={`mailto:${item.address}`}
                    className="text-secondary hover:text-foreground font-medium transition-colors break-all"
                  >
                    {item.address}
                  </a>
                  <p className="text-sm text-muted mt-1">{item.label}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 border border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/5 md:col-span-2 lg:col-span-1"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-5">
              <Phone className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Start a Project</h3>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Ready to build? Request a demo or tell us about your AI product idea.
            </p>
            <Link
              href="/request-demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary font-semibold text-white text-sm hover:shadow-neon transition-all"
            >
              Send a Message
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
