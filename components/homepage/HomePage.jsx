import Heading from "../general/Heading";
import FolkSongs from "./components/FolkSongs";
import Hero from "./components/Hero";
import RagaClock from "./components/RagaClock";
import About from "./components/About";
import Pathways from "./components/Pathways";
import Joining from "./components/Joining";
import Videos from "./components/Videos";
import MusicChronicle from "./components/MusicChronicle";
import Testimonials from "../general/Testimonials";
import CTA from "../general/CTA";
import { FAQSection } from "../about/FAQSection";
import { homeFaqs } from "../../data/faq";
import { currentRagaId } from "../../data/ragas";

export default function HomePage({ articles }) {
  return (
    <>
      <Hero />
      <RagaClock initialRagaId={currentRagaId()} />
      <About />
      <section id="courses" className="scroll-mt-[68px]">
        <Heading hindi="बन्दिश" className="wrap pb-8 lg:pb-10">Two courses to choose from</Heading>
        <Pathways />
      </section>
      <Joining />
      <FolkSongs />
      <Videos />
      <MusicChronicle articles={articles} />
      <Testimonials />
      <FAQSection items={homeFaqs} />
      <CTA />
    </>
  );
}
