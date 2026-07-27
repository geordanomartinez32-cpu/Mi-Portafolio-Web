import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function BrandingSection() {
  const containerRef = useRef(null);
  const circleRef = useRef(null);

  useGSAP(() => {
    const trigger = containerRef.current;
    const circle = circleRef.current;

    if (!trigger || !circle) return;

    // Timeline for pin and circle expansion
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger,
        start: 'top top',
        end: '+=150%',
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    tl.fromTo(
      circle,
      { clipPath: 'circle(0% at 50% 50%)' },
      { clipPath: 'circle(150% at 50% 50%)', ease: 'none' }
    );

    // Animate content inside the expanding circle
    tl.fromTo(
      '.branding-content',
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.15, duration: 0.4 },
      '-=0.6'
    );
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      id="branding-section"
      className="relative w-full h-screen overflow-hidden bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors duration-500"
    >
      {/* Background Section Content (Visible initially) */}
      <div className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center z-10">
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
          [ SECCIÓN 01 / BRANDING ]
        </span>
        <h2 className="text-4xl sm:text-6xl font-display font-black uppercase tracking-tighter mb-4 max-w-3xl">
          Construcción de Identidad Coherente
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-lg text-sm sm:text-base font-mono uppercase">
          [ Despliza para revelar nuestro manifiesto de marca ]
        </p>
      </div>

      {/* Foreground Contrasting Circle Container (Inverted Colors) */}
      <div
        ref={circleRef}
        className="absolute inset-0 bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 flex flex-col justify-center p-4 sm:p-6 md:p-12 z-20 overflow-y-auto"
        style={{ clipPath: 'circle(0% at 50% 50%)' }}
      >
        <div className="max-w-6xl mx-auto w-full flex flex-col justify-center my-auto py-2">
          {/* Header */}
          <div className="branding-content flex items-center gap-3 mb-2 sm:mb-6">
            <div className="p-1.5 sm:p-2 border border-zinc-50 dark:border-zinc-950">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest">
              SOMOS LO QUE EN EL FONDO QUEREMOS SER
            </span>
          </div>

          {/* Title */}
          <h2 className="branding-content text-2xl sm:text-5xl md:text-7xl font-display font-black uppercase tracking-tight leading-none mb-3 sm:mb-8">
            MANIFIESTO <br />
            <span className="text-zinc-400 dark:text-zinc-500">DE LA MARCA MULTIMEDIA</span>
          </h2>

          {/* Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-6 w-full mt-1 sm:mt-4">
            <div className="branding-content p-3.5 sm:p-6 border border-zinc-800 dark:border-zinc-200 flex flex-col justify-between min-h-0 md:min-h-[12rem]">
              <span className="font-mono text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 mb-1 sm:mb-0">[ 01 / CONCEPTO ]</span>
              <div>
                <h3 className="font-display font-bold text-xs sm:text-base md:text-lg uppercase mb-1 sm:mb-2">No creo en crear por crear.</h3>
                <p className="text-[11px] sm:text-xs text-zinc-400 dark:text-zinc-600 leading-tight sm:leading-normal">
                  Creo en el diseño con propósito, en las estrategias que generan resultados y en las experiencias digitales que conectan con las personas.
                </p>
              </div>
            </div>

            <div className="branding-content p-3.5 sm:p-6 border border-zinc-800 dark:border-zinc-200 flex flex-col justify-between min-h-0 md:min-h-[12rem]">
              <span className="font-mono text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 mb-1 sm:mb-0">[ 02 / ADAPTACIÓN ]</span>
              <div>
                <h3 className="font-display font-bold text-xs sm:text-base md:text-lg uppercase mb-1 sm:mb-2">La creatividad</h3>
                <p className="text-[11px] sm:text-xs text-zinc-400 dark:text-zinc-600 leading-tight sm:leading-normal">
                  La creatividad no es solo hacer algo que se vea bien,es resolver problemas, comunicar ideas y construir confianza.
                  Cada logotipo, sitio web, campaña, fotografía, video o pieza gráfica representa una oportunidad para transformar una marca en algo memorable.
                </p>
              </div>
            </div>

            <div className="branding-content p-3.5 sm:p-6 border border-zinc-800 dark:border-zinc-200 flex flex-col justify-between min-h-0 md:min-h-[12rem]">
              <span className="font-mono text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 mb-1 sm:mb-0">[ 03 / MOVIMIENTO ]</span>
              <div>
                <h3 className="font-display font-bold text-xs sm:text-base md:text-lg uppercase mb-1 sm:mb-2">Mi compromiso</h3>
                <p className="text-[11px] sm:text-xs text-zinc-400 dark:text-zinc-600 leading-tight sm:leading-normal">
                  combinar diseño, tecnología y estrategia para desarrollar soluciones que aporten valor real, impulsen negocios y fortalezcan la presencia digital de quienes confían en mi trabajo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
