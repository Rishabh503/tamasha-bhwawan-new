"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { band } from "../../../data/band";
import { siteConfig } from "../../../data/metaData";
import { stopMusic } from "../../general/player";
import { playSwara } from "../../general/sound";

// Left to right on the carpet: seated players in the middle, under the words.
const cast = [
  { id: "walker", height: 0.92 },
  { id: "cymbals", height: 1 },
  { id: "tanpura", height: 0.94 },
  { id: "veena", height: 0.74 },
  { id: "baithak", height: 0.74 },
  { id: "dancer", height: 0.92 },
  { id: "drummer", height: 1 },
  { id: "rider", height: 1.04 },
].map((player) => ({ ...band.find(({ id }) => id === player.id), ...player }));

const NOTE_MS = 480;
const upAndDown = [...cast.keys(), ...[...cast.keys()].reverse()];

const Lamp = ({ className }) => (
  <svg viewBox="0 0 40 150" className={`lamp ${className}`}>
    <path fill="#eab183" d="M19 0h2v92h-2zM12 92h16l4 8H8zM11 132h18l-4 8H15z" />
    <path fill="#f3b92f" d="M9 100h22l3 16-5 16H11l-5-16z" />
    <path fill="#fff0c2" d="M20 104c7 9 7 13 7 16a7 7 0 0 1-14 0c0-3 0-7 7-16z" />
  </svg>
);

export default function Hero() {
  const [playing, setPlaying] = useState({ index: null, turn: 0 });
  const timers = useRef([]);

  const cancel = () => timers.current.forEach(clearTimeout);
  useEffect(() => cancel, []);

  // The swaras rise from Sa to high Sa across the carpet, in the order of data/band.js.
  const sing = (index) => {
    playSwara(band[index].ratio);
    setPlaying(({ turn }) => ({ index, turn: turn + 1 }));
  };
  const tap = (index) => {
    cancel();
    stopMusic();
    sing(index);
  };
  const singAll = () => {
    cancel();
    stopMusic();
    timers.current = upAndDown.map((index, step) => setTimeout(() => sing(index), step * NOTE_MS));
  };

  return (
    <section className="bhawan on-dark">
      <div aria-hidden="true" className="bhawan-arch">
        <div className="bhawan-sky">
          <div className="stars absolute inset-0" />
          <svg viewBox="0 0 40 40" className="absolute right-[12%] top-[60%] hidden w-9 sm:block xl:right-[19%] xl:top-[30%] xl:w-16">
            <path fill="#f3e3b0" d="M27 3a18 18 0 1 0 10 25A15 15 0 0 1 27 3z" />
          </svg>
          <div className="skyline" />
          <Lamp className="left-[9%]" />
          <Lamp className="right-[9%]" />
        </div>
      </div>

      <div className="wrap relative text-center">
        <h1 className="font-display text-[min(9.6vw,2.5rem)] sm:text-[clamp(2.375rem,5.1vw,6.5rem)]">
          Learn Hindustani <br />classical singing
        </h1>
        <p className="mx-auto mt-4 max-w-[31ch] sm:max-w-[52ch] lg:text-[clamp(1.125rem,1.3vw,1.4375rem)]">
          Khayal and light classical vocal in Delhi and online, from your first notes to the
          Visharad and UGC NET Music exams.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <a className="btn !bg-haldi !text-ink" href={siteConfig.admissionForm} target="_blank" rel="noopener noreferrer">
            Apply for admission
          </a>
          <a className="link py-2 font-semibold" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
            Ask on WhatsApp
          </a>
        </div>
      </div>

      <div className="relative">
        <div aria-hidden="true" className="carpet" />
        <div role="group" aria-label="Tap a musician to hear a swara" className="cast">
          {cast.map(({ id, size, who, height }, index) => {
            const active = playing.index === index;
            return (
              <button key={id} type="button" onClick={() => tap(index)} aria-label={`Play ${band[index].latin}`} className="player">
                <span lang="hi" className={`font-display swara ${active ? "text-ground" : "text-haldi"}`}>{band[index].swara}</span>
                <Image
                  key={active ? playing.turn : "rest"}
                  src={`/images/band/${id}.webp`}
                  alt={`From a ragamala painting: ${who}`}
                  width={size[0]}
                  height={size[1]}
                  priority
                  sizes="(min-width: 640px) 18vw, 25vw"
                  style={{ "--h": height }}
                  className={active ? "hop" : ""}
                />
              </button>
            );
          })}
        </div>
        <p className="relative px-4 pb-3 pt-2 text-center font-medium">
          Tap a musician<span className="hidden sm:inline"> to hear a swara</span>, or{" "}
          <button type="button" onClick={singAll} className="link cursor-pointer font-semibold">hear the full scale</button>
        </p>
      </div>

      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <clipPath id="grand-arch" clipPathUnits="objectBoundingBox">
          <path d="M0 1V.4Q0 .3 .05 .29Q.05 .2 .12 .19Q.13 .115 .22 .11Q.24 .055 .34 .055Q.44 .05 .5 0Q.56 .05 .66 .055Q.76 .055 .78 .11Q.87 .115 .88 .19Q.95 .2 .95 .29Q1 .3 1 .4V1Z" />
        </clipPath>
        <clipPath id="tall-arch" clipPathUnits="objectBoundingBox">
          <path d="M0 1V.19Q0 .145 .08 .14Q.08 .095 .2 .09Q.21 .05 .35 .045Q.45 .04 .5 0Q.55 .04 .65 .045Q.79 .05 .8 .09Q.92 .095 .92 .14Q1 .145 1 .19V1Z" />
        </clipPath>
      </svg>
    </section>
  );
}
