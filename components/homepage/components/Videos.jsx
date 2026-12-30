"use client";

import Heading from "../../general/Heading";
import { useState } from "react";

const lectures = [
  {
    id: "R3N3vl6GRJc",
    title: "Gharana and khayal gayaki for UGC NET Music",
    desc: "The Gwalior, Agra, Kirana and Jaipur styles, their bandishes, and how exam questions are asked.",
    duration: "20:29",
  },
  {
    id: "ntOPlCwpcvM",
    title: "Sarang ang ke raag",
    desc: "Shuddha Sarang, Madhmad Sarang and Brindavani Sarang compared by vadi, samvadi and pakad.",
    duration: "22:47",
  },
  {
    id: "d9AKaut_bSk",
    title: "Sangeet ke granth, part 1",
    desc: "Natyashastra, Brihaddeshi and Sangeet Ratnakar in order, for UGC NET Music.",
    duration: "30:14",
  },
];

export default function Videos() {
  const [selectedId, setSelectedId] = useState(lectures[0].id);
  const [playing, setPlaying] = useState(false);
  const lecture = lectures.find(({ id }) => id === selectedId);

  return (
    <section id="videos" className="section on-dark scroll-mt-[68px] bg-forest">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading hindi="सुनिए">Listen to free lectures</Heading>
          <a className="link font-semibold" href="https://www.youtube.com/@TamashaBhawanMusic" target="_blank" rel="noopener noreferrer">
            All lectures on YouTube
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12">
          <div className="relative aspect-video self-start bg-black lg:col-span-8">
            {/* YouTube loads only after a click, which keeps the page fast. */}
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${lecture.id}?autoplay=1`}
                title={lecture.title}
                className="absolute inset-0 size-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="zoom absolute inset-0 size-full cursor-pointer bg-mineral" aria-label={`Play ${lecture.title}`}>
                <img src={`https://i.ytimg.com/vi/${lecture.id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover mix-blend-luminosity" />
                <span className="absolute bottom-0 left-0 bg-ground px-7 py-4 font-semibold text-ink">Play lecture</span>
              </button>
            )}
          </div>

          <ul className="space-y-1.5 lg:col-span-4">
            {lectures.map((item) => {
              const selected = item.id === selectedId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSelectedId(item.id);
                      setPlaying(true);
                    }}
                    className={`w-full cursor-pointer p-5 text-left transition-colors ${selected ? "bg-ground text-ink" : "bg-white/10 hover:bg-white/20"}`}
                  >
                    <span className="block text-lg font-semibold leading-snug">{item.title}</span>
                    <span className="mt-2 block">{item.desc}</span>
                    <span className="mt-2 block tabular-nums">{item.duration}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
