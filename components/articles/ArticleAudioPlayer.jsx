"use client";

import { useEffect, useRef, useState } from "react";

export default function ArticleAudioPlayer({ audioUrl, title, durationSec }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(durationSec || 0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error("Audio playback error", e));
      setIsPlaying(true);
    }
  };

  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 1.75, 2];
    const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackRate(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const skipSeconds = (sec) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(0, Math.min(duration, audioRef.current.currentTime + sec));
  };

  const formatTime = (secs) => {
    if (isNaN(secs) || secs === Infinity) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  if (!audioUrl) return null;

  const small = "min-h-11 cursor-pointer px-3 font-medium hover:underline";

  return (
    <section id="audio-edition" aria-label={`Audio for ${title}`} className="mb-10 bg-panel p-5">
      <audio ref={audioRef} src={audioUrl} preload="none" muted={isMuted} />
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={togglePlay} className="btn">{isPlaying ? "Pause" : "Play audio"}</button>
        <button type="button" onClick={() => skipSeconds(-10)} className={small}>Back 10 s</button>
        <button type="button" onClick={() => skipSeconds(10)} className={small}>Forward 10 s</button>
        <button type="button" onClick={cycleSpeed} className={small} aria-label={`Playback speed ${playbackRate}`}>{playbackRate}x</button>
        <button type="button" onClick={() => setIsMuted(!isMuted)} className={small}>{isMuted ? "Unmute" : "Mute"}</button>
      </div>
      <div className="mt-4 flex items-center gap-4 tabular-nums">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          aria-label="Seek"
          className="h-11 w-full accent-ink"
        />
        <span>{formatTime(duration)}</span>
      </div>
    </section>
  );
}
