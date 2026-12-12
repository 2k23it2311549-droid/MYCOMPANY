"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { assetPath } from "@/data/portfolio";

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  isMuted: false,
  toggleMute: () => {},
});

export function useAudioPlayer() {
  return useContext(AudioContext);
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(assetPath("/audio/theme.mp3"));
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    const tryPlay = () => {
      if (!audioRef.current) return;
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay until first user gesture
          setIsPlaying(false);
        });
    };

    tryPlay();

    const unlockOnGesture = () => {
      if (!audioRef.current) return;
      if (audioRef.current.paused && !audioRef.current.muted) {
        tryPlay();
      }
    };

    window.addEventListener("pointerdown", unlockOnGesture, { once: true });
    window.addEventListener("keydown", unlockOnGesture, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.muted = false;
      setIsMuted(false);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return;
    }

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <AudioContext.Provider value={{ isPlaying, isMuted, toggleMute }}>
      {children}

      {/* Persistent Floating Miniature Mohit Disc & Mute Toggle */}
      <button
        onClick={toggleMute}
        aria-label={isMuted || !isPlaying ? "Unmute background music" : "Mute background music"}
        className="fixed bottom-12 left-4 lg:bottom-6 lg:left-6 z-30 flex items-center gap-2.5 sm:gap-3 bg-[#1C1D20]/95 backdrop-blur-md text-white pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 sm:py-2 rounded-full border border-white/15 shadow-2xl cursor-pointer hover:border-[#455CE9] transition-colors"
      >
        <div
          className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-[#455CE9] shrink-0 ${
            isPlaying && !isMuted ? "animate-globe" : ""
          }`}
        >
          <img
            src={assetPath("/images/mohit-portrait.jpg")}
            alt="Mohit Disc"
            className="w-full h-full object-cover object-top"
          />
          <span className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-[#1C1D20] border border-white/60" />
        </div>
        <span className="text-xs font-medium tracking-wide flex items-center gap-1.5">
          {isPlaying && !isMuted ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#7C8FFF]" />
              <span>Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-white/60" />
              <span>{isMuted ? "Muted" : "Play Audio"}</span>
            </>
          )}
        </span>
      </button>
    </AudioContext.Provider>
  );
}
