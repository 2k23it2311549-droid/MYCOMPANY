"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { assetPath } from "@/data/portfolio";

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  toggleMute: () => void;
}

const TARGET_VOLUME = 0.55;

const AudioContext = createContext<AudioContextValue>({
  isPlaying: true,
  isMuted: false,
  toggleMute: () => {},
});

export function useAudioPlayer() {
  return useContext(AudioContext);
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const playInFlightRef = useRef(false);
  const userMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const fadeVolume = (audio: HTMLAudioElement, to: number, onDone?: () => void) => {
    if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
    const from = audio.volume;
    const start = performance.now();
    const duration = 380;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * t));
      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
        onDone?.();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    audio.muted = false;

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", unlockOnGesture, true);
      window.removeEventListener("keydown", unlockOnGesture, true);
    };

    const startPlayback = async () => {
      if (!audio || userMutedRef.current || playInFlightRef.current) return;
      if (!audio.paused) {
        fadeVolume(audio, TARGET_VOLUME);
        removeUnlockListeners();
        return;
      }

      playInFlightRef.current = true;
      try {
        await audio.play();
        setIsPlaying(true);
        fadeVolume(audio, TARGET_VOLUME);
        removeUnlockListeners();
      } catch {
        // Browser autoplay policy requires first user gesture; keep listeners active
      } finally {
        playInFlightRef.current = false;
      }
    };

    const unlockOnGesture = () => {
      if (!audio || userMutedRef.current) return;
      if (audio.paused) {
        void startPlayback();
      } else {
        removeUnlockListeners();
      }
    };

    const onCanPlay = () => {
      if (audio.paused && !userMutedRef.current) {
        void startPlayback();
      }
    };

    void startPlayback();
    audio.addEventListener("canplay", onCanPlay);
    window.addEventListener("pointerdown", unlockOnGesture, true);
    window.addEventListener("keydown", unlockOnGesture, true);

    return () => {
      if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
      audio.removeEventListener("canplay", onCanPlay);
      removeUnlockListeners();
      audio.pause();
    };
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted || userMutedRef.current) {
      userMutedRef.current = false;
      audio.muted = false;
      setIsMuted(false);
      setIsPlaying(true);
      if (audio.paused && !playInFlightRef.current) {
        playInFlightRef.current = true;
        audio.volume = 0;
        audio
          .play()
          .then(() => fadeVolume(audio, TARGET_VOLUME))
          .catch(() => {})
          .finally(() => {
            playInFlightRef.current = false;
          });
      } else {
        fadeVolume(audio, TARGET_VOLUME);
      }
      return;
    }

    if (audio.paused) {
      userMutedRef.current = false;
      audio.muted = false;
      setIsMuted(false);
      setIsPlaying(true);
      if (!playInFlightRef.current) {
        playInFlightRef.current = true;
        audio.volume = 0;
        audio
          .play()
          .then(() => fadeVolume(audio, TARGET_VOLUME))
          .catch(() => {})
          .finally(() => {
            playInFlightRef.current = false;
          });
      }
      return;
    }

    userMutedRef.current = true;
    setIsMuted(true);
    fadeVolume(audio, 0, () => {
      audio.muted = true;
    });
  };

  return (
    <AudioContext.Provider value={{ isPlaying, isMuted, toggleMute }}>
      {children}

      <audio
        ref={audioRef}
        src={assetPath("/audio/theme.mp3")}
        loop
        playsInline
        preload="auto"
        className="hidden"
      />

      {/* Persistent Floating Miniature Mohit Disc & Mute Toggle */}
      <button
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
        className="fixed bottom-12 left-4 lg:bottom-6 lg:left-6 z-30 flex items-center gap-2.5 sm:gap-3 bg-[#1C1D20]/95 backdrop-blur-md text-white pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 sm:py-2 rounded-full border border-white/15 shadow-2xl cursor-pointer hover:border-[#455CE9] transition-colors"
      >
        <div
          className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-[#455CE9] shrink-0 ${
            !isMuted ? "animate-globe" : ""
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
          {!isMuted ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#7C8FFF]" />
              <span>Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-white/60" />
              <span>Muted</span>
            </>
          )}
        </span>
      </button>
    </AudioContext.Provider>
  );
}
