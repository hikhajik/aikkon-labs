import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DemoRequestForm } from "@/components/DemoRequestForm";
import { MouseGlow } from "@/components/MouseGlow";
import { BrandLogo } from "@/components/AikkonLogo";
import { techStackCourses } from "@/lib/data";

export const metadata: Metadata = {
  title: "Request Demo | Aikkon Labs",
  description:
    "Schedule a training demo or enterprise AI consultation with Aikkon Labs.",
};

type SearchParams = Promise<{ course?: string; enquiry?: string }>;

export default async function RequestDemoPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const courseName = params.course ? decodeURIComponent(params.course) : undefined;
  const enquiryParam = params.enquiry ? decodeURIComponent(params.enquiry) : undefined;
  const matched = courseName
    ? techStackCourses.find((c) => c.name === courseName)
    : undefined;
  const defaultEnquiry =
    enquiryParam ?? (matched ? `course-${matched.id}` : undefined);

  return (
    <>
      <MouseGlow />
      <div className="min-h-screen relative">
        <header className="border-b border-white/10 glass-strong sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link href="/" aria-label="Aikkon Labs home">
              <BrandLogo size={40} />
            </Link>
            <Link
              href="/#tech-stack"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to trainings
            </Link>
          </div>
        </header>

        <main className="section-padding">
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
            <span className="inline-block text-secondary text-sm font-semibold tracking-widest uppercase mb-4">
              Get Started
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Request a <span className="text-gradient">Demo</span>
            </h1>
            <p className="text-muted text-lg leading-relaxed max-w-xl mx-auto">
              Tell us how we can help. Fill in your details and select what you&apos;d like to
              enquire about — we&apos;ll reach out to schedule your session.
            </p>
          </div>

          <DemoRequestForm courseName={courseName} defaultEnquiry={defaultEnquiry} />
        </main>
      </div>
    </>
  );
}
