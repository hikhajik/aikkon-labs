import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MouseGlow } from "@/components/MouseGlow";
import { PageLoader } from "@/components/PageLoader";
import { Hero } from "@/sections/Hero";
import { Services } from "@/sections/Services";
import { Products } from "@/sections/Products";
import { CustomBuild } from "@/sections/CustomBuild";
import { Industries } from "@/sections/Industries";
import { WhyChooseUs } from "@/sections/WhyChooseUs";
import { Process } from "@/sections/Process";
import { CaseStudies } from "@/sections/CaseStudies";
import { Testimonials } from "@/sections/Testimonials";
import { TechStack } from "@/sections/TechStack";
import { Blog } from "@/sections/Blog";
import { CTA } from "@/sections/CTA";
import { Contact } from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <PageLoader />
      <MouseGlow />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <Products />
        <CustomBuild />
        <Industries />
        <WhyChooseUs />
        <Process />
        <CaseStudies />
        <Testimonials />
        <TechStack />
        <Blog />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
