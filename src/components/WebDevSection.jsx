import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Code2, LayoutGrid, Terminal, Play, RotateCcw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function WebDevSection() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 75%',
        end: 'bottom 25%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      '.code-block-entrance',
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    tl.fromTo(
      '.ui-block-entrance',
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=1'
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="webdev-section"
      className="relative w-full min-h-screen py-24 md:py-32 flex flex-col justify-center items-center bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full px-6 flex flex-col items-start mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
          [ SECCIÓN 03 / DESARROLLO ]
        </span>
        <h2 className="text-4xl sm:text-6xl font-display font-black uppercase tracking-tighter">
          CÓDIGO Y RETÍCULA
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl w-full px-6 items-stretch">
        {/* Left Side: Code Block */}
        <div className="code-block-entrance flex flex-col h-full">
          <div className="bg-zinc-900 border border-zinc-800 dark:border-zinc-800 rounded-none overflow-hidden shadow-lg flex flex-col h-full font-mono text-xs text-zinc-300">
            {/* Header bar of window */}
            <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-zinc-800 dark:bg-zinc-700" />
                <span className="w-3 h-3 rounded-full bg-zinc-800 dark:bg-zinc-700" />
                <span className="w-3 h-3 rounded-full bg-zinc-800 dark:bg-zinc-700" />
              </div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                <Terminal className="w-3 h-3" />
                animation-controller.js
              </span>
            </div>
            
            {/* Window Content */}
            <div className="p-6 overflow-x-auto leading-relaxed flex-grow">
              <span className="text-zinc-500 block mb-2">// Inicialización de controlador interactivo</span>
              <p><span className="text-zinc-400">import</span> &#123; <span className="text-zinc-100">gsap</span> &#125; <span className="text-zinc-400">from</span> <span className="text-zinc-400">'gsap'</span>;</p>
              <p><span className="text-zinc-400">import</span> &#123; <span className="text-zinc-100">ScrollTrigger</span> &#125; <span className="text-zinc-400">from</span> <span className="text-zinc-400">'gsap/ScrollTrigger'</span>;</p>
              
              <p className="mt-4"><span className="text-zinc-500">// Registrar plugin</span></p>
              <p><span className="text-zinc-100">gsap</span>.<span className="text-zinc-400">registerPlugin</span>(<span className="text-zinc-100">ScrollTrigger</span>);</p>
              
              <p className="mt-4"><span className="text-zinc-400">export function</span> <span className="text-zinc-100">initInteractiveUI</span>() &#123;</p>
              <p className="pl-4"><span className="text-zinc-400">return</span> <span className="text-zinc-100">gsap</span>.<span className="text-zinc-400">timeline</span>(&#123;</p>
              <p className="pl-8"><span className="text-zinc-100">scrollTrigger</span>: &#123;</p>
              <p className="pl-12"><span className="text-zinc-100">trigger</span>: <span className="text-zinc-400">".multimedia-container"</span>,</p>
              <p className="pl-12"><span className="text-zinc-100">start</span>: <span className="text-zinc-400">"top center"</span>,</p>
              <p className="pl-12"><span className="text-zinc-100">scrub</span>: <span className="text-zinc-400">true</span></p>
              <p className="pl-8">&#125;</p>
              <p className="pl-4">&#125;)</p>
              <p className="pl-4">.<span className="text-zinc-400">to</span>(<span className="text-zinc-400">".bar"</span>, &#123; <span className="text-zinc-100">scaleY</span>: <span className="text-zinc-400">1.8</span>, <span className="text-zinc-100">stagger</span>: <span className="text-zinc-400">0.05</span> &#125;);</p>
              <p>&#125;</p>
            </div>
          </div>
        </div>

        {/* Right Side: UI Block */}
        <div className="ui-block-entrance flex flex-col h-full justify-center">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 shadow-md flex flex-col justify-between h-full min-h-[350px]">
            {/* Top row */}
            <div className="flex justify-between items-center pb-6 border-b border-zinc-100 dark:border-zinc-800">
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                <LayoutGrid className="w-4 h-4" />
                [ COMPONENTE INTERACTIVO ]
              </span>
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
            </div>

            {/* Middle: Equalizer widget */}
            <div className="my-8 flex flex-col gap-4">
              <h3 className="font-display font-black text-xl uppercase tracking-wide">
                MULTIMEDIA EQUALIZER
              </h3>
              
              {/* Decorative Audio wave / Equalizer */}
              <div className="h-24 flex items-end gap-1.5 justify-center py-2 border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
                {[40, 70, 50, 90, 30, 85, 60, 45, 80, 55, 95, 35, 75, 45, 65].map((val, i) => (
                  <div
                    key={i}
                    className="w-2.5 bg-zinc-900 dark:bg-zinc-100 transition-all duration-300 hover:bg-zinc-400"
                    style={{ height: `${val}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Row controls */}
            <div className="flex gap-4">
              <button className="flex-1 py-3 px-4 rounded-none border border-zinc-950 dark:border-zinc-50 bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 hover:bg-zinc-50 hover:text-zinc-950 dark:hover:bg-zinc-950 dark:hover:text-zinc-50 font-mono text-xs uppercase tracking-wider transition-all duration-200 flex justify-center items-center gap-2 cursor-pointer interactive-hover">
                <Play className="w-4 h-4 fill-current" />
                REPRODUCIR
              </button>
              <button className="py-3 px-4 rounded-none border border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 font-mono text-xs uppercase transition-all duration-200 cursor-pointer interactive-hover" aria-label="Reiniciar">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
