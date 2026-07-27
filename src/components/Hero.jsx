import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Initial fade in for the container grid lines
    tl.fromTo(
      '.hero-grid',
      { opacity: 0 },
      { opacity: 0.15, duration: 1.5 }
    );

    // Stagger reveal of metadata/header texts
    tl.fromTo(
      '.hero-meta',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 },
      '-=1.2'
    );

    // Split text words slide up from overflow container
    tl.fromTo(
      '.split-word-1',
      { y: '100%' },
      { y: '0%', duration: 1.2, stagger: 0.08 },
      '-=0.8'
    );

    tl.fromTo(
      '.split-word-2',
      { y: '100%' },
      { y: '0%', duration: 1.2, stagger: 0.08 },
      '-=1.0'
    );

    // Float arrow down indicator
    tl.fromTo(
      '.hero-arrow',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.5'
    );

    // Continuous float animation for arrow
    gsap.to('.hero-arrow-icon', {
      y: 8,
      duration: 1.2,
      yoyo: true,
      repeat: -1,
      ease: 'power1.inOut',
    });
  }, { scope: containerRef });

  const phrase1 = "No hacemos ruido.";
  const phrase2 = "Hacemos que te escuchen.";

  return (
    <section
      ref={containerRef}
      id="hero-section"
      className="relative w-full h-screen flex flex-col justify-between p-6 md:p-12 overflow-hidden bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors duration-500"
    >
      {/* Grid Pattern Background */}
      <div className="hero-grid absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:3rem_3rem] md:bg-[size:4rem_4rem] pointer-events-none" />

      {/* Hero Header Metadata */}
      <div className="w-full flex justify-between items-start z-10 pt-16 md:pt-12">
        <div className="hero-meta flex flex-col">
          <span className="font-display font-extrabold text-lg tracking-tighter">G.M.B.</span>
          <span className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">© 2026</span>
        </div>
        <div className="hero-meta text-right hidden sm:block">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            [ PORTFOLIO.v1 ]
          </span>
        </div>
      </div>

      {/* Main Copy Typographies */}
      <div className="w-full flex flex-col justify-center items-start my-auto z-10 max-w-5xl">
        <div className="hero-meta mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-zinc-950 dark:bg-zinc-50 rounded-none animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Tecnólogo Multimedia & Creative Developer
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black tracking-tight leading-none uppercase">
          {/* Muted Statement (No hacemos ruido) */}
          <span className="block overflow-hidden mb-2 text-zinc-400 dark:text-zinc-500">
            {phrase1.split(" ").map((word, i) => (
              <span
                key={i}
                className="split-word-1 inline-block mr-[0.2em] transform origin-bottom"
              >
                {word}
              </span>
            ))}
          </span>
          {/* Hard Contrast Accent (Hacemos que te escuchen.) */}
          <span className="block overflow-hidden text-zinc-950 dark:text-zinc-50">
            {phrase2.split(" ").map((word, i) => (
              <span
                key={i}
                className="split-word-2 inline-block mr-[0.2em] transform origin-bottom"
              >
                {word}
              </span>
            ))}
          </span>
        </h1>
      </div>

      {/* Scroll Down Section Indicator */}
      <div className="w-full flex justify-between items-end z-10">
        <div className="hero-meta text-xs font-mono uppercase text-zinc-400 dark:text-zinc-500 hidden md:block">
          [ DESPLIZA PARA EXPLORAR / SCROLL ]
        </div>
        
        <a
          href="#branding-section"
          className="hero-arrow flex items-center gap-3 group text-zinc-950 dark:text-zinc-50 focus:outline-none interactive-hover"
          aria-label="Ir a sección branding"
        >
          <span className="text-xs font-bold tracking-widest uppercase border-b-2 border-transparent group-hover:border-zinc-950 dark:group-hover:border-zinc-50 transition-all duration-300">
            EXPLORAR
          </span>
          <div className="hero-arrow-icon p-2 border-2 border-zinc-950 dark:border-zinc-50 bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 transition-colors duration-300">
            <ArrowDown className="w-4 h-4" />
          </div>
        </a>
      </div>
    </section>
  );
}
