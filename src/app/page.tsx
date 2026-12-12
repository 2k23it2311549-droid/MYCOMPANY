"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Volume2, VolumeX } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoundedButton from "@/components/RoundedButton";
import ProjectModal from "@/components/ProjectModal";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { usePageTransition } from "@/components/TransitionContext";
import { useAudioPlayer } from "@/components/AudioContext";
import {
  PROFILE,
  PROJECTS,
  Project,
  SLIDER_HIGHLIGHTS,
  assetPath,
} from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const { navigate } = usePageTransition();
  const { isPlaying, isMuted, toggleMute } = useAudioPlayer();

  // Marquee refs
  const firstText = useRef<HTMLParagraphElement>(null);
  const secondText = useRef<HTMLParagraphElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  // Sliding gallery refs
  const slidingSectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const circleCurveRef = useRef<HTMLDivElement>(null);

  // About reveal ref
  const descriptionRef = useRef<HTMLElement>(null);

  // Project modal state
  const [modal, setModal] = useState({ active: false, index: 0 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // 1. Velocity-reactive infinite marquee + hero parallax
  useEffect(() => {
    let xPercent = 0;
    let direction = -1;
    let rafId = 0;

    const animate = () => {
      if (xPercent < -100) xPercent = 0;
      else if (xPercent > 0) xPercent = -100;

      if (firstText.current && secondText.current) {
        gsap.set(firstText.current, { xPercent });
        gsap.set(secondText.current, { xPercent });
      }
      xPercent += 0.065 * direction;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const ctx = gsap.context(() => {
      if (sliderRef.current) {
        gsap.to(sliderRef.current, {
          scrollTrigger: {
            trigger: document.documentElement,
            start: 0,
            end: window.innerHeight,
            scrub: 0.25,
            onUpdate: (e) => {
              direction = e.direction * -1;
            },
          },
          x: "-300px",
        });
      }

      if (heroImgRef.current) {
        gsap.to(heroImgRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Word reveal in About section
      if (descriptionRef.current) {
        const words = descriptionRef.current.querySelectorAll(".reveal-word");
        gsap.fromTo(
          words,
          { opacity: 0.2, y: 12 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.03,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: descriptionRef.current,
              start: "top 80%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          }
        );
      }

      // Dual-row opposing parallax + curved bottom transition
      if (slidingSectionRef.current && row1Ref.current && row2Ref.current) {
        gsap.to(row1Ref.current, {
          x: -140,
          ease: "none",
          scrollTrigger: {
            trigger: slidingSectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(row2Ref.current, {
          x: 140,
          ease: "none",
          scrollTrigger: {
            trigger: slidingSectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (circleCurveRef.current && slidingSectionRef.current) {
        gsap.to(circleCurveRef.current, {
          height: 0,
          ease: "none",
          scrollTrigger: {
            trigger: slidingSectionRef.current,
            start: "bottom bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const introWords =
    "Building intelligent AI systems and laying the foundation for S&M Industries.".split(
      " "
    );

  return (
    <main className="relative bg-white text-[#1C1D20] overflow-x-hidden">
      {/* HERO SECTION */}
      <section
        id="hero-section"
        className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[680px] bg-white text-[#1C1D20] overflow-hidden flex flex-col justify-between"
      >
        <Header />

        {/* Mobile/Tablet: Photo sits in normal flow with 100% visibility; Desktop (lg+): Centered full-height background */}
        <div className="relative lg:absolute lg:inset-0 lg:pb-10 flex items-center lg:items-end justify-center pointer-events-none select-none overflow-hidden px-4 lg:px-0">
          <img
            ref={heroImgRef}
            src={assetPath("/images/mohit-hero.jpg")}
            alt={PROFILE.name}
            className="h-[52vh] sm:h-[60vh] lg:h-[88vh] w-auto object-contain object-bottom"
          />
        </div>

        {/* Middle Row: Location Pill (Left) + Role Callout (Right) */}
        <div className="relative z-20 flex flex-col lg:flex-row items-end lg:items-center justify-between px-5 sm:px-8 lg:px-14 py-3 lg:py-0 lg:my-auto gap-4">
          {/* Located in Kanpur Pill + Spinning Mohit Disc + Mute Control */}
          <button
            onClick={toggleMute}
            aria-label={isMuted || !isPlaying ? "Play / Unmute Music" : "Mute Music"}
            className="hidden lg:flex items-center gap-5 bg-[#1C1D20] text-white pl-6 pr-3 py-3 rounded-r-full -ml-14 shadow-lg cursor-pointer border-none text-left hover:bg-[#26282D] transition-colors"
          >
            <div className="text-xs leading-snug">
              <p className="text-white/60 flex items-center gap-1.5">
                Located in
                {isPlaying && !isMuted ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#7C8FFF]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-white/50" />
                )}
              </p>
              <p className="font-medium">{PROFILE.location}</p>
            </div>
            <div
              className={`relative w-11 h-11 rounded-full bg-[#313338] border-2 border-[#455CE9] overflow-hidden flex items-center justify-center shrink-0 ${
                isPlaying && !isMuted ? "animate-globe" : ""
              }`}
            >
              <img
                src={assetPath("/images/mohit-portrait.jpg")}
                alt="Mohit Disc Logo"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute w-3 h-3 rounded-full bg-[#1C1D20] border border-white/70" />
            </div>
          </button>

          {/* Right Role Callout (never overlaps photo on mobile/tablet) */}
          <div className="w-full lg:w-auto lg:ml-auto lg:mr-0 text-right lg:max-w-xs text-[#1C1D20]">
            <ArrowDownRight className="hidden lg:block w-7 h-7 mb-6 ml-auto text-[#1C1D20]" />
            <h2 className="text-base sm:text-xl lg:text-3xl font-normal leading-snug tracking-tight text-[#1C1D20]">
              {PROFILE.roleLine1}
              <br />
              <span className="text-[#1C1D20]/80 text-xs sm:text-base lg:text-2xl">
                {PROFILE.roleLine2}
              </span>
            </h2>
          </div>
        </div>

        {/* Bottom Infinite Velocity-Reactive Marquee */}
        <div className="relative z-20 py-2.5 bg-white/95 border-t border-[rgba(28,29,32,0.08)] overflow-hidden select-none">
          <div
            ref={sliderRef}
            className="relative flex whitespace-nowrap will-change-transform"
          >
            <p
              ref={firstText}
              className="text-xs md:text-sm uppercase tracking-[0.28em] font-normal text-[#1C1D20]/70 pr-10 m-0"
            >
              {PROFILE.name} — {PROFILE.venture} — {PROFILE.name} — {PROFILE.venture} —
            </p>
            <p
              ref={secondText}
              className="text-xs md:text-sm uppercase tracking-[0.28em] font-normal text-[#1C1D20]/70 pr-10 m-0"
            >
              {PROFILE.name} — {PROFILE.venture} — {PROFILE.name} — {PROFILE.venture} —
            </p>
          </div>
        </div>
      </section>

      {/* EDITORIAL ABOUT INTRO */}
      <section
        ref={descriptionRef}
        className="relative z-10 bg-white px-5 sm:px-8 md:px-24 py-16 sm:py-24 md:py-36"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-7">
            <p className="text-2xl sm:text-3xl md:text-[2.25rem] leading-[1.35] font-normal tracking-tight text-[#1C1D20]">
              {introWords.map((word, i) => (
                <span key={i} className="reveal-word inline-block mr-[0.28em]">
                  {word}
                </span>
              ))}
            </p>
          </div>

          <div className="md:col-span-5 md:pl-8 flex flex-col justify-between gap-10">
            <p className="text-[15px] md:text-base leading-relaxed text-[#4E5156]">
              B.Tech IT student at PSIT Kanpur (2023–2027) and former Trainee
              Developer Intern at Vardhman Group. Passionate about Generative AI,
              full-stack architecture, and turning ideas into ventures like{" "}
              <span className="text-[#1C1D20] font-medium">
                {PROFILE.venture}
              </span>
              .
            </p>

            <div>
              <RoundedButton
                onClick={() => navigate("/about", "About")}
                backgroundColor="#455CE9"
                className="w-36 h-36 md:w-40 md:h-40 bg-[#1C1D20] text-white border-none text-sm font-normal"
                strength={0.35}
              >
                About me
              </RoundedButton>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORK + CURSOR-FOLLOWING MODAL */}
      <section className="relative z-10 bg-white px-5 sm:px-8 md:px-24 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E7175] mb-6">
            Recent Work &amp; Venture
          </p>

          <div className="border-t border-[rgba(28,29,32,0.14)]">
            {PROJECTS.map((project, index) => (
              <div
                key={project.slug}
                onMouseEnter={() => setModal({ active: true, index })}
                onMouseLeave={() => setModal({ active: false, index })}
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 py-10 md:py-12 px-2 md:px-6 border-b border-[rgba(28,29,32,0.14)] cursor-pointer transition-opacity duration-300 hover:opacity-60"
              >
                <div className="transition-transform duration-300 group-hover:-translate-x-2">
                  <h3 className="text-3xl sm:text-5xl md:text-[3.5rem] font-normal tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#6E7175] mt-1 md:hidden">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-6 mt-3 sm:mt-0 text-sm md:text-base text-[#1C1D20]/80 transition-transform duration-300 group-hover:translate-x-2">
                  <span>{project.services}</span>
                  <span className="text-xs text-[#6E7175]">{project.year}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-16">
            <RoundedButton
              onClick={() => navigate("/work", "Work")}
              backgroundColor="#455CE9"
              className="px-9 py-5 text-sm md:text-base text-[#1C1D20] hover:text-white"
              strength={0.25}
            >
              More work{" "}
              <sup className="ml-1 text-xs opacity-60">{PROJECTS.length}</sup>
            </RoundedButton>
          </div>
        </div>

        <ProjectModal modal={modal} projects={PROJECTS} />
      </section>

      {/* SLIDING DUAL-ROW HIGHLIGHTS + CURVED FOOTER TRANSITION */}
      <section
        ref={slidingSectionRef}
        className="relative z-10 bg-white pt-6 sm:pt-10 pb-24 sm:pb-36 overflow-hidden"
      >
        <div className="space-y-4 sm:space-y-6">
          {/* Row 1 */}
          <div
            ref={row1Ref}
            className="flex gap-4 sm:gap-6 w-max -ml-6 sm:-ml-[10vw] will-change-transform"
          >
            {SLIDER_HIGHLIGHTS.slice(0, 3)
              .concat(SLIDER_HIGHLIGHTS.slice(0, 2))
              .map((card, idx) => (
                <div
                  key={idx}
                  style={{ backgroundColor: card.bg }}
                  className="relative w-[260px] sm:w-[340px] md:w-[420px] h-[190px] sm:h-[220px] md:h-[260px] shrink-0 rounded-xl p-6 sm:p-8 flex flex-col justify-between text-white overflow-hidden"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/40" />
                  <span className="relative z-10 text-xs uppercase tracking-[0.18em] text-white/75">
                    {card.label}
                  </span>
                  <div className="relative z-10">
                    <h4 className="text-2xl md:text-3xl font-normal tracking-tight">
                      {card.title}
                    </h4>
                    <p className="text-sm text-white/80 mt-1">{card.detail}</p>
                  </div>
                </div>
              ))}
          </div>

          {/* Row 2 */}
          <div
            ref={row2Ref}
            className="flex gap-4 sm:gap-6 w-max -ml-16 sm:-ml-[25vw] will-change-transform"
          >
            {SLIDER_HIGHLIGHTS.slice(3)
              .concat(SLIDER_HIGHLIGHTS.slice(3, 5))
              .map((card, idx) => (
                <div
                  key={idx}
                  style={{ backgroundColor: card.bg }}
                  className="relative w-[260px] sm:w-[340px] md:w-[420px] h-[190px] sm:h-[220px] md:h-[260px] shrink-0 rounded-xl p-6 sm:p-8 flex flex-col justify-between text-white overflow-hidden"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/40" />
                  <span className="relative z-10 text-xs uppercase tracking-[0.18em] text-white/75">
                    {card.label}
                  </span>
                  <div className="relative z-10">
                    <h4 className="text-2xl md:text-3xl font-normal tracking-tight">
                      {card.title}
                    </h4>
                    <p className="text-sm text-white/80 mt-1">{card.detail}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Curved White-to-Dark Footer Transition */}
        <div
          ref={circleCurveRef}
          className="relative w-full h-[60px] md:h-[100px] mt-12 md:mt-16 overflow-hidden pointer-events-none"
        >
          <div className="w-[150%] -ml-[25%] h-[750%] rounded-b-[50%] bg-white shadow-[0_60px_50px_rgba(0,0,0,0.45)]" />
        </div>
      </section>

      <Footer />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
