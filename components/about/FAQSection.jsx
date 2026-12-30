import Heading from "../general/Heading";
import Image from "next/image";

// Native <details>, so every answer is in the HTML and works without script.
export const FAQSection = ({ items }) => (
  <section id="faq" className="wrap section grid gap-x-6 gap-y-10 lg:grid-cols-12">
    <div className="flex flex-col justify-between gap-10 lg:col-span-4">
      <Heading hindi="सवाल-जवाब">Common questions</Heading>
      <Image src="/images/band/drummer.webp" alt="From a ragamala painting: a woman playing a barrel drum" width={495} height={822} sizes="28vw" className="hidden w-[58%] max-w-xs lg:block" />
    </div>
    <div className="space-y-1.5 lg:col-span-8">
        {items.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="group bg-panel">
            <summary className="flex cursor-pointer items-start justify-between gap-6 p-5 text-lg font-semibold leading-snug lg:p-6 lg:text-xl">
              <h3>{question}</h3>
              <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[68ch] px-5 pb-6 text-[1.0625rem] leading-relaxed lg:px-6 lg:pb-8">{answer}</p>
          </details>
        ))}
    </div>
  </section>
);
