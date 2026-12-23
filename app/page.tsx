import { pageMetadata } from "./lib/seo";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import ServiceAreas from "./components/ServiceAreas";
import RecentCases from "./components/RecentCases";
import TeamSection from "./components/TeamSection";
import CTATestimonial from "./components/CTATestimonial";
import Footer from "./components/Footer";

export const metadata = pageMetadata(
  "/",
  "We Repair Only Sub-Zero | Houston Sub-Zero Repair Specialists",
  "Independent Sub-Zero repair specialists in Houston. EPA 608 certified technicians. Serving River Oaks, Memorial, Katy, Sugar Land and surrounding areas. Call (346) 413-8813."
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <ServiceAreas />
        <TeamSection />
        <RecentCases />
        <CTATestimonial />
      </main>
      <Footer />
    </>
  );
}
