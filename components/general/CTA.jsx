import Image from "next/image";
import { siteConfig } from "../../data/metaData";

export default function CTA() {
  return (
    <section id="talk" className="section on-dark relative overflow-hidden bg-sindoor">
      <Image src="/images/band/rider.webp" alt="From a ragamala painting: a rider on a white horse with an attendant" width={741} height={801} sizes="26vw" className="absolute bottom-0 right-[3%] hidden w-[25vw] lg:block" />
      <div className="wrap">
        <h2 className="t-lead rise max-w-[36ch] font-semibold">
          Not sure where to begin? Call or message us and a teacher will help you choose.
        </h2>
        <a href={`tel:${siteConfig.phone}`} className="font-display grow mt-8 block whitespace-nowrap text-[9.6vw] lg:text-[7.6vw] hover:underline">
          +91 93103 95103
        </a>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a className="btn" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
          <a className="link font-semibold" href={siteConfig.admissionForm} target="_blank" rel="noopener noreferrer">Apply for admission</a>
        </div>
      </div>
    </section>
  );
}
