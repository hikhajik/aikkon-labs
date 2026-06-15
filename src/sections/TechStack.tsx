"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { techStackCourses } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function TechStack() {
  const [activeId, setActiveId] = useState(techStackCourses[0].id);
  const active = techStackCourses.find((c) => c.id === activeId) ?? techStackCourses[0];

  return (
    <section
      id="tech-stack"
      className="section-padding relative overflow-hidden"
      aria-labelledby="tech-heading"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Trainings"
          title="Technology Trainings & Curriculum"
          description="Select a training to explore the full curriculum. Each track includes hands-on modules, Beginner → Expert progression, and a Request Demo option."
        />

        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          role="tablist"
          aria-label="Technology trainings"
        >
          {techStackCourses.map((course) => {
            const isActive = activeId === course.id;
            return (
              <motion.button
                key={course.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="tech-course-panel"
                id={`tab-${course.id}`}
                variants={fadeInUp}
                onClick={() => setActiveId(course.id)}
                className={cn(
                  "px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300",
                  isActive
                    ? "bg-gradient-to-r from-primary/30 to-secondary/20 border border-primary/50 text-foreground shadow-neon"
                    : "glass text-muted hover:text-foreground hover:border-primary/30"
                )}
              >
                {course.name}
              </motion.button>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id="tech-course-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className="glass-strong rounded-2xl border border-white/10 overflow-hidden"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid lg:grid-cols-5 gap-0">
              <div className="lg:col-span-2 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-white/10 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5">
                <span className="inline-block text-xs font-semibold text-secondary uppercase tracking-widest mb-3">
                  {active.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4">{active.name}</h3>
                <p className="text-muted leading-relaxed mb-6">{active.description}</p>

                <div className="flex flex-wrap gap-3 mb-8">
                  <span className="inline-flex items-center gap-2 text-sm glass px-3 py-1.5 rounded-lg text-muted">
                    <Clock className="w-4 h-4 text-secondary" aria-hidden="true" />
                    {active.duration}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm glass px-3 py-1.5 rounded-lg text-muted">
                    <GraduationCap className="w-4 h-4 text-accent" aria-hidden="true" />
                    {active.level}
                  </span>
                </div>

                <Link
                  href={`/request-demo?course=${encodeURIComponent(active.name)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary font-semibold text-white text-sm hover:shadow-neon transition-all hover:scale-[1.02] w-full sm:w-auto justify-center"
                >
                  Request Demo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-3 p-8 md:p-10">
                <div className="flex items-center gap-2 mb-6">
                  <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
                  <h4 className="font-semibold text-lg">Training Curriculum</h4>
                </div>

                <div className="space-y-6">
                  {active.modules.map((module, index) => (
                    <div key={module.title}>
                      <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-2">
                        Module {index + 1} — {module.title}
                      </p>
                      <ul className="space-y-2" role="list">
                        {module.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2 text-sm text-muted"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                    Learning Outcomes
                  </p>
                  <ul className="grid sm:grid-cols-1 gap-2" role="list">
                    {active.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="text-sm text-foreground/90 flex items-start gap-2"
                      >
                        <span className="text-accent font-bold" aria-hidden="true">
                          ✓
                        </span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
