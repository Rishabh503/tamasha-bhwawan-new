import Heading from "../../general/Heading";
import Image from "next/image";
import Link from "next/link";

const facts = [
  ["One to one", "Your teacher listens to your riyaz and corrects it."],
  ["Delhi and online", "Study in the city, or join live from anywhere."],
  ["Up to Visharad", "The Gandharva syllabus, starting at Prarambhik."],
  ["UGC NET Music", "Theory, treatises and past question papers."],
];

const fields = ["bg-haldi", "bg-mineral", "bg-panel", "on-dark bg-forest"];

export default function About() {
  return (
    <section id="about" className="wrap section grid gap-x-6 gap-y-10 lg:grid-cols-12 lg:items-center">
      <div className="flex items-end justify-center bg-night px-6 pt-10 lg:col-span-5 lg:self-stretch">
        <Image
          src="/images/band/baithak.webp"
          alt="From a ragamala painting: a veena player and a listener seated together"
          width={598}
          height={647}
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="w-full max-w-lg"
        />
      </div>
      <div className="lg:col-span-7 lg:pl-[5vw]">
        <Heading hindi="आलाप">Taught voice to voice</Heading>
        <p className="t-lead rise mt-6 max-w-[54ch]">
          In the guru-shishya tradition a student learns by listening, repeating and being corrected.
          We teach the same way, and add written notation and theory for students who sit exams.{" "}
          <Link className="link" href="/about">About the academy</Link>
        </p>
        <dl className="mt-10 grid gap-1.5 sm:grid-cols-2 lg:mt-14">
          {facts.map(([term, detail], index) => (
            <div key={term} className={`rise p-6 ${fields[index]}`}>
              <dt className="font-display t-sub">{term}</dt>
              <dd className="mt-2 max-w-[28ch]">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
