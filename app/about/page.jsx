import { HeroSection } from '../../components/about/HeroSection';
import { OurStorySection } from '../../components/about/OurStorySection';
import { VisionMissionSection } from '../../components/about/VisionMissionSection';
import { FAQSection } from '../../components/about/FAQSection';
import { ContactSection } from "../../components/about/ContactSection";
import { JsonLd } from "../../components/general/JsonLd";
import { aboutFaqs } from "../../data/faq";
import { aboutPageMetadata, breadcrumbJsonLd, faqJsonLd } from "../../data/metaData";

export const metadata = aboutPageMetadata;
export default function AboutUs() {
  return (
    <div className="dark-velvet-bg text-[#f5e6a8] font-sans-modern min-h-screen overflow-x-hidden relative">
      <HeroSection />
      <OurStorySection />
      <VisionMissionSection />
      <FAQSection items={aboutFaqs} />
      <JsonLd data={faqJsonLd(aboutFaqs, "/about")} />
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <ContactSection />
    </div>
  );
}