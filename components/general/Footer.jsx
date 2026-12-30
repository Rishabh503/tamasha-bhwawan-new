import Image from "next/image";
import Link from "next/link";
import { ragaHours } from "../../data/ragas";
import { soundCredits } from "../../data/recordings";
import { siteConfig } from "../../data/metaData";

const pages = [
  ["/about", "About"],
  ["/courses", "Courses"],
  ["/articles", "Articles"],
  ["/product", "Riyaz planner"],
  ["/contact", "Contact"],
];
const channels = [
  ["https://www.youtube.com/@TamashaBhawanMusic", "YouTube"],
  ["https://t.me/tamashabhawanmusic", "Telegram"],
  [siteConfig.whatsapp, "WhatsApp"],
];

export const Footer = () => (
  <footer className="on-dark bg-ink">
    <div className="wrap pb-6 pt-16 lg:pt-24">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-5">
          <Image src={siteConfig.logo} alt="" width={500} height={500} sizes="144px" className="-ml-3 -mt-4 size-36" />
          <p className="t-lead mt-3 max-w-[34ch]">
            Hindustani classical vocal in Delhi and online, with preparation for Gandharva
            Mahavidyalaya and UGC NET Music exams.
          </p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <ul>
            {pages.map(([href, label]) => (
              <li key={href}><Link href={href} className="inline-block py-1.5 hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <ul className="lg:col-span-2">
          {channels.map(([href, label]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:underline">{label}</a>
            </li>
          ))}
        </ul>
        <address className="col-span-2 not-italic lg:col-span-3">
          <a href={`tel:${siteConfig.phone}`} className="block py-1.5 hover:underline">+91 93103 95103</a>
          <a href={`mailto:${siteConfig.email}`} className="block py-1.5 hover:underline">{siteConfig.email}</a>
          <p className="py-1.5">Delhi, India</p>
        </address>
      </div>

      <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:items-end">
        <blockquote lang="hi" className="font-display text-[clamp(1.375rem,2.5vw,2.5rem)] lg:col-span-7">
          पोथी पढ़ि पढ़ि जग मुआ, पण्डित भया न कोय।<br />ढाई आखर प्रेम का, पढ़े सो पण्डित होय॥
        </blockquote>
        <p className="max-w-[52ch] lg:col-span-5">
          Kabir: no one grew wise by reading books alone. Whoever learns the few letters of love is wise.
        </p>
      </div>

      <p lang="hi" className="font-display hindi footer-name mt-8" aria-label="तमाशा भवन, Tamasha Bhawan">तमाशा भवन</p>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-x-10 gap-y-3 text-[0.9375rem]">
        <p>© {new Date().getFullYear()} Tamasha Bhawan</p>
        <details className="max-w-[80ch]">
          <summary className="link cursor-pointer">Painting and music credits</summary>
          <ul className="mt-3 space-y-1">
            {ragaHours.map(({ id, credit }) => <li key={id}>{credit}.</li>)}
            <li>Vasant Ragini, Amber, early 17th century. The Metropolitan Museum of Art.</li>
            <li>All paintings are in the public domain, via Wikimedia Commons.</li>
            {soundCredits.map((credit) => <li key={credit}>{credit}.</li>)}
          </ul>
        </details>
      </div>
    </div>
  </footer>
);
