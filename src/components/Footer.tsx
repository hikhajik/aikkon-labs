"use client";

import { Linkedin, Twitter, Github, Youtube, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/AikkonLogo";
import { contactInfo, footerLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <a href="#" className="inline-block mb-5" aria-label="Aikkon Labs">
              <BrandLogo size={40} />
            </a>
            <p className="text-muted text-sm leading-relaxed max-w-sm mb-6">
              Aikkon Labs builds enterprise AI products for the future. We partner
              with global organizations to design, deploy, and scale intelligent
              systems that drive measurable business outcomes.
            </p>
            <div className="flex gap-3" aria-label="Social media links">
              {[
                { icon: Linkedin, label: "LinkedIn", href: "#" },
                { icon: Twitter, label: "Twitter", href: "#" },
                { icon: Github, label: "GitHub", href: "#" },
                { icon: Youtube, label: "YouTube", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted hover:text-foreground hover:border-primary/40 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.services.map((item) => (
                <li key={item}>
                  <a
                    href={item === "Custom AI Products" ? "#custom-build" : "#services"}
                    className="text-muted text-sm hover:text-secondary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              Solutions
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.solutions.map((item) => (
                <li key={item}>
                  <a href="#products" className="text-muted text-sm hover:text-secondary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-4" role="list">
              <li>
                <a
                  href="#contact"
                  className="flex items-start gap-3 text-muted text-sm hover:text-foreground transition-colors group"
                >
                  <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{contactInfo.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-start gap-3 text-muted text-sm hover:text-secondary transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{contactInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactInfo.hrEmail}`}
                  className="flex items-start gap-3 text-muted text-sm hover:text-secondary transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{contactInfo.hrEmail}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-muted text-sm">
          <p>&copy; 2020 Aikkon Labs. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 justify-center">
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact Us
            </a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
