import Image from "next/image";
import { siteConfig } from "../../data/metaData";

const ask = (message) => `${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
const orderLink = ask('Hi! I\'m interested in ordering the "Riyaz Planner" (₹999). Please provide me with more details about payment and delivery.');

const contents = [
  "90 days of structured practice",
  "A daily practice log with time tracking",
  "30+ paltas to work through",
  "Technique exercises",
  "Do's and don'ts of riyaz",
  "Goals and milestones",
  "Monthly review pages",
  "Guess the Raga activity",
  "A musical vision board",
  "Quotes from master musicians",
];
const details = [
  ["Format", "A5 printed journal"],
  ["Pages", "120+"],
  ["Languages", "Hindi and English"],
  ["Suitable for", "Beginner to advanced"],
];
const notes = [
  ["UGC NET Music notes", "₹2899"],
  ["RPSC Music notes", "₹3000"],
  ["TGT and PGT Music notes", "₹2000"],
];
const reviews = [
  ["Priya Sharma", "This planner has completely transformed my practice routine. The raga tracking system is incredible!"],
  ["Rajesh Kumar", "As a tabla student, this helps me organize my practice sessions perfectly. Highly recommended!"],
  ["Anita Devi", "Great quality and very detailed. My guru is impressed with my progress tracking."],
];

export default function ProductPage() {
  return (
    <>
      <section className="grid bg-mineral lg:min-h-[calc(100svh-68px)] lg:grid-cols-12">
        <div className="wrap flex flex-col justify-between gap-12 py-10 lg:col-span-6 lg:py-14">
          <div>
            <div>
          <p lang="hi" className="font-display t-head ">रियाज़</p>
          <h1 className="font-display t-hero">Riyaz planner</h1>
        </div>
            <p className="t-lead mt-6 max-w-[40ch]">
              A 90-day practice journal for Indian classical vocalists. Plan your riyaz, log it and
              see how far you have come.
            </p>
          </div>
          <div>
            <p className="font-display t-head">₹999</p>
            <p className="mt-2">Regular price <s>₹1499</s>. Shipping is extra.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a className="btn" href={orderLink} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
              <a className="link font-semibold" href={ask('Hello! I have some questions about the "Riyaz Planner". Can you help me?')} target="_blank" rel="noopener noreferrer">
                Ask a question
              </a>
            </div>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden lg:col-span-6 lg:aspect-auto">
          <Image src="/planner.jpg" alt="Cover of the Riyaz Planner by Tamasha Bhawan" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_55%]" />
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
          <Image src="/planner2.jpg" alt="Open planner showing a habit tracker and a raga page" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
        </div>
        <div className="lg:col-span-7 lg:pl-8">
          <h2 className="font-display t-head rise">What is inside</h2>
          <ul className="t-lead mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {contents.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6">
            {details.map(([term, value]) => (
              <div key={term}>
                <dt className="text-soft">{term}</dt>
                <dd className="text-xl font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-haldi">
        <div className="wrap">
          <h2 className="font-display t-head rise">Exam notes</h2>
          <ul className="mt-10 grid gap-1.5">
            {notes.map(([name, price]) => (
              <li key={name}>
                <a
                  href={ask(`Hello! I have some questions about the "${name}". Can you help me?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display t-sub grid gap-x-8 gap-y-2 bg-black/10 sm:grid-cols-2 p-5 transition-colors hover:bg-ink hover:text-ground lg:p-7"
                >
                  <span>{name}</span>
                  <span>{price}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6">Choose a set to ask about it on WhatsApp.</p>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="font-display t-head rise">What buyers say</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {reviews.map(([name, text]) => (
            <figure key={name} className="rise">
              <blockquote className="t-lead">“{text}”</blockquote>
              <figcaption className="mt-3 font-semibold">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
