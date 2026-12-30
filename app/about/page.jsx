import Image from "next/image";
import { FAQSection } from "../../components/about/FAQSection";
import CTA from "../../components/general/CTA";
import { JsonLd } from "../../components/general/JsonLd";
import { aboutFaqs } from "../../data/faq";
import { aboutPageMetadata, breadcrumbJsonLd, faqJsonLd } from "../../data/metaData";

export const metadata = aboutPageMetadata;

export default function AboutUs() {
  return (
    <>
      <JsonLd data={faqJsonLd(aboutFaqs, "/about")} />
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />

      <section className="grid bg-mineral lg:min-h-[80svh] lg:grid-cols-12">
        <div className="wrap flex flex-col justify-between gap-12 py-10 lg:col-span-6 lg:py-14">
          <div>
          <p lang="hi" className="font-display t-head ">तमाशा भवन</p>
          <h1 className="font-display t-hero">About Tamasha Bhawan</h1>
        </div>
          <p className="t-lead max-w-[42ch]">
            We are a Hindustani classical music academy in Delhi, teaching since 2015. Tamasha means
            a joyful show, and we want learning to feel like one.
          </p>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden lg:col-span-6 lg:aspect-auto">
          <Image
            src="/images/ragamala/vasant.jpg"
            alt="Vasant Ragini: Krishna dances in a spring grove while women play drums and cymbals"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_70%]"
          />
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[32rem]">
          <Image
            src="https://res.cloudinary.com/dhe9p6bo0/image/upload/v1745739567/WhatsApp_Image_2025-02-05_at_20.31.04_b5620e85_fu6eul.jpg"
            alt="Tamasha Bhawan"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-6 lg:pl-8">
          <h2 className="font-display t-head rise">How it began</h2>
          <div className="t-lead mt-8 max-w-[56ch] space-y-5">
            <p className="rise">
              Tamasha Bhawan grew out of small baithaks in Delhi, where people sat close to the
              singer and listened. It is now an academy with students in the city and online.
            </p>
            <p className="rise">
              Lessons follow the guru-shishya way: you hear a phrase, sing it back and are corrected
              until it settles. Alongside singing we teach notation, theory and history.
            </p>
            <p className="rise">
              We prepare students for Gandharva Mahavidyalaya vocal exams, for UGC NET Music, and for
              singing on stage.
            </p>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="wrap bg-haldi py-16 lg:py-28">
          <h2 className="font-display t-head rise">Our vision</h2>
          <p className="t-lead rise mt-6 max-w-[42ch]">
            Hindustani classical music that keeps passing from one generation to the next, wherever
            its students live, without losing the oral tradition it comes from.
          </p>
        </div>
        <div className="wrap on-dark bg-night py-16 lg:py-28">
          <h2 className="font-display t-head rise">Our mission</h2>
          <p className="t-lead rise mt-6 max-w-[42ch]">
            To train voices carefully and in the right order, to guide serious students through exams
            and concerts, and to open ragas to anyone who wants to learn them.
          </p>
        </div>
      </section>

      <FAQSection items={aboutFaqs} />
      <CTA />
    </>
  );
}
