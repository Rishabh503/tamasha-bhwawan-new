import Image from "next/image";
import { programmes } from "../../../data/programmes";

const fields = ["bg-haldi", "bg-mineral"];

export default function Pathways({ headingLevel: Heading = "h3" }) {
  return programmes.map((programme, index) => (
    <article key={programme.id} id={programme.id} className={`grid scroll-mt-[68px] lg:grid-cols-12 ${fields[index % fields.length]}`}>
      <div className={`relative min-h-72 overflow-hidden lg:col-span-5 ${index % 2 ? "lg:order-2" : ""}`}>
        <Image src={programme.image} alt={programme.imageAlt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
      </div>
      <div className="wrap py-12 lg:col-span-7 lg:py-20">
        <p lang="hi" className="font-display t-hero rise">{programme.hindi}</p>
        <Heading className="font-display t-head rise">{programme.title}</Heading>
        <p className="t-lead rise mt-6 max-w-[52ch]">{programme.desc}</p>
        <ul className="rise mt-8 grid max-w-4xl gap-x-8 gap-y-3 sm:grid-cols-2">
          {programme.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 bg-ink" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a className="btn" href={programme.enrollLink} target="_blank" rel="noopener noreferrer" aria-label={`Apply for ${programme.title}`}>
            Apply for this course
          </a>
          <p className="font-medium">{programme.level}. {programme.duration}.</p>
        </div>
      </div>
    </article>
  ));
}
