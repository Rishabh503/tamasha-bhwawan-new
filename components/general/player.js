import { useSyncExternalStore } from "react";

// One audio element for the whole page, so two pieces of music never play over each other.
const silent = { id: null, status: "idle", time: 0, length: 0 };
const listeners = new Set();
let state = silent;
let audio;

const set = (next) => {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
};
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

function element() {
  if (audio) return audio;
  audio = new Audio();
  audio.preload = "none";
  audio.addEventListener("playing", () => set({ status: "playing" }));
  audio.addEventListener("waiting", () => set({ status: "loading" }));
  audio.addEventListener("timeupdate", () => set({ time: audio.currentTime, length: audio.duration || 0 }));
  audio.addEventListener("ended", stopMusic);
  audio.addEventListener("error", () => state.id && set({ status: "error" }));
  return audio;
}

export function stopMusic() {
  audio?.pause();
  set(silent);
}

export function playMusic(id, src) {
  const player = element();
  set({ id, status: "loading", time: 0, length: 0 });
  player.src = src;
  player.play().catch((error) => {
    // Switching pieces quickly cancels the earlier play(), which is not a failure.
    if (error.name !== "AbortError" && state.id === id) set({ status: "error" });
  });
}

export const usePlayer = () => useSyncExternalStore(subscribe, () => state, () => silent);
