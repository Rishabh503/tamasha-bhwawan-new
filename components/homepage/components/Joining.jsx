import Heading from "../../general/Heading";
import Image from "next/image";
import { band } from "../../../data/band";
import { siteConfig } from "../../../data/metaData";

const steps = [
  ["Sing for us", "Send a short recording of your singing with the admission form.", "walker"],
  ["Get your level", "We listen for pitch and voice, then suggest where to begin.", "cymbals"],
  ["Practise and be corrected", "Join live lessons and bring your riyaz back each time.", "veena"],
  ["Sit the exam", "Prepare for a Gandharva exam when you and your teacher feel ready.", "dancer"],
];

function Musician({ id, className, sizes }) {
  const { size, who } = band.find((player) => player.id === id);
  return (
    <Image src={`/images/band/${id}.webp`} alt={`From a ragamala painting: ${who}`} width={size[0]} height={size[1]} sizes={sizes} className={className} />
  );
}

export default function Joining() {
  return (
    <section id="joining" className="overflow-hidden bg-panel pt-[clamp(4rem,6vw,6rem)]">
      <div className="wrap stairs-intro relative z-10">
        <Heading hindi="सीढ़ी दर सीढ़ी">Four steps to joining</Heading>
        <p className="t-lead mt-4 max-w-[36ch]">Start with one recording. Beginners are welcome.</p>
        <a className="btn mt-6" href={siteConfig.admissionForm} target="_blank" rel="noopener noreferrer">Send your recording</a>
      </div>

      {/* Phones look at the stairs from the front, so the musicians wait on the top step. */}
      <div className="mt-10 flex items-end justify-center gap-3 lg:hidden">
        {["veena", "dancer", "cymbals"].map((id) => (
          <Musician key={id} id={id} sizes="25vw" className="h-36 w-auto object-contain object-bottom" />
        ))}
      </div>

      <ol className="stairs">
        {steps.map(([title, detail, musician], index) => (
          <li key={title} className="stair" style={{ "--n": index + 1 }}>
            <Musician id={musician} sizes="20vw" className="stair-musician" />
            <div className="stair-face">
              <h3 className="font-display t-sub">{title}</h3>
              <p className="mt-2 max-w-[34ch]">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
