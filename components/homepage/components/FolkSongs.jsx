import Image from "next/image";
import Heading from "../../general/Heading";

const songs = [
  ["मांड", "Maand", "The desert song of Rajasthan. Raga Mand takes its name and its turns from it."],
  ["पहाड़ी", "Pahadi", "Tunes from the Himalayan hills, now sung as a light evening raga."],
  ["कजरी", "Kajri", "Rain songs of Mirzapur and Banaras, taken up by thumri singers."],
  ["चैती", "Chaiti", "Sung in the month of Chait, when spring is turning to summer."],
  ["होरी", "Hori", "Songs of Holi in Braj, very often set in Raga Kafi."],
  ["लावणी", "Lavani", "The song of Maharashtra's folk theatre. That theatre is called tamasha."],
];

export default function FolkSongs() {
  return (
    <section id="folk" className="section relative overflow-hidden bg-haldi">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading hindi="लोकगीत">Folk songs that shaped ragas</Heading>
          <p className="t-lead rise mt-6 max-w-[34ch]">
            Many ragas were village songs first. Knowing the song makes the raga easier to feel.
          </p>
          <Image src="/images/band/tanpura.webp" alt="Cut from a ragamala painting: a musician carrying a yellow lute" width={399} height={520} sizes="(min-width: 1024px) 30vw, 70vw" className="rise mt-10 w-3/4 max-w-sm lg:w-full" />
        </div>
        <dl className="lg:col-span-8">
          {songs.map(([hindi, name, detail]) => (
            <div key={name} className="rise grid items-center gap-x-8 py-1 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <dt className="font-display">
                <span lang="hi" className="block text-[clamp(3.25rem,6.6vw,6.75rem)] text-sindoor">{hindi}</span>
              </dt>
              <dd className="pb-5 sm:pb-0"><strong className="font-display t-sub block">{name}</strong><span className="mt-1 block max-w-[40ch]">{detail}</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
