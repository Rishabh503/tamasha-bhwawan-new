"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { currentRagaId, ragaHours } from "../../../data/ragas";
import { ragaRecordings } from "../../../data/recordings";
import { playMusic, stopMusic, usePlayer } from "../../general/player";

const subscribe = () => () => {};
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

export default function RagaClock({ initialRagaId }) {
  // The server picks the raga for the hour; the browser corrects it if the page was cached.
  const nowId = useSyncExternalStore(subscribe, () => currentRagaId(), () => initialRagaId);
  const [pickedId, setPickedId] = useState(null);
  const current = ragaHours.find(({ id }) => id === (pickedId ?? nowId));
  const isNow = current.id === nowId;

  const music = usePlayer();
  const recording = ragaRecordings[current.id];
  const playing = music.id === `raga-${current.id}`;
  const play = (id) => playMusic(`raga-${id}`, ragaRecordings[id].src);
  const toggle = () => (playing && music.status !== "error" ? stopMusic() : play(current.id));
  const pick = (id) => {
    setPickedId(id);
    // Someone already listening moves on to the raga they picked.
    if (music.id?.startsWith("raga-") && id !== current.id) play(id);
  };

  let label = `Listen to Raga ${current.raga}`;
  if (playing && music.status === "loading") label = "Loading, tap to stop";
  if (playing && music.status === "playing") label = "Stop the music";
  if (playing && music.status === "error") label = "Try again";

  return (
    <section
      id="ragas"
      className={`grid lg:min-h-[calc(100svh-68px)] lg:grid-cols-12 transition-colors duration-500 ${current.dark ? "on-dark" : ""}`}
      style={{ backgroundColor: current.field }}
    >
      <div className="wrap flex flex-col justify-between gap-8 py-8 lg:col-span-7 lg:py-10">
        <div>
          <h2 className="font-display">
            <span lang="hi" className="t-hero block">हर पहर का राग</span>
            <span className="t-sub mt-1 block">Every hour has its raga</span>
          </h2>
          <p className="t-lead mt-4 max-w-[46ch]">
            Hindustani music gives each raga a time of day, and painters gave each one a picture.
            Pick an hour, then listen.
          </p>
        </div>

        <div>
          <p className="t-lead" aria-live="polite">
            {isNow ? "Right now in Delhi it is the hour of" : "Tradition gives this hour to"}
            <strong className="font-display t-head my-1 flex flex-wrap items-baseline gap-x-5 font-normal">
              <span lang="hi">राग {current.hindi}</span>
              <span className="t-sub">Raga {current.raga}</span>
            </strong>
            sung {current.when}.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={toggle} className="btn min-w-64 gap-3">
              <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="currentColor" aria-hidden="true">
                {playing && music.status !== "error" ? <path d="M2 2h12v12H2z" /> : <path d="M3 1l11 7-11 7z" />}
              </svg>
              {label}
            </button>
            <p className="max-w-[44ch] text-[0.9375rem]" role="status">
              {playing && music.status === "error" ? (
                "This recording could not be loaded. Check your connection."
              ) : (
                <><strong className="font-semibold">{recording.artist}</strong>, {recording.what}</>
              )}
            </p>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <div aria-hidden="true" className="h-1.5 flex-1 bg-current/20">
              <div className="h-full bg-current" style={{ width: playing && music.length ? `${(music.time / music.length) * 100}%` : 0 }} />
            </div>
            <span className="w-24 text-right text-[0.9375rem] tabular-nums">
              {playing && music.length ? `${clock(music.time)} / ${clock(music.length)}` : ""}
            </span>
          </div>

          <div role="group" aria-label="Choose the raga for another time of day" className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {ragaHours.map((hour) => {
              const selected = hour.id === current.id;
              return (
                <button
                  key={hour.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => pick(hour.id)}
                  className={`min-h-12 cursor-pointer px-2 text-[0.9375rem] font-medium transition-colors ${
                    selected
                      ? current.dark ? "bg-ground text-ink" : "bg-ink text-ground"
                      : current.dark ? "bg-white/15 hover:bg-white/30" : "bg-black/10 hover:bg-black/20"
                  }`}
                >
                  {hour.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <figure className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:aspect-auto">
        <Image
          key={current.id}
          src={`/images/ragamala/${current.id}.jpg`}
          alt={current.alt}
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          style={{ objectPosition: current.position }}
          className="swap-in object-cover"
        />
      </figure>
    </section>
  );
}
