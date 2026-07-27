import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { GraduationCap, Code2, ShieldAlert } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 70%',
        end: 'bottom 30%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      '.about-title',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    tl.fromTo(
      '.about-stagger-item',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' },
      '-=0.5'
    );
  }, { scope: containerRef });

  const infoBlocks = [
    {
      icon: <GraduationCap className="w-8 h-8 stroke-[1.5]" />,
      title: 'FORMACIÓN EN ITLA',
      tag: '[ EDUCACIÓN ]',
      desc: 'Tecnólogo en Multimedia por el Instituto Tecnológico de Las Américas (ITLA). Formación rigurosa en diseño interactivo, optimización de medios y algoritmos creativos.',
    },
    {
      icon: <ShieldAlert className="w-8 h-8 stroke-[1.5]" />,
      title: 'ESTÉTICA BRUTALISTA',
      tag: '[ FILOSOFÍA ]',
      desc: 'Apostamos por la belleza de lo simple, dejando atrás los excesos. Priorizamos la armonía visual a través de contrastes equilibrados, líneas geométricas limpias, tipografías elegantes y una funcionalidad fluida que garantiza una experiencia excelente.',
    },
    {
      icon: <Code2 className="w-8 h-8 stroke-[1.5]" />,
      title: 'TECNOLOGÍAS DE ACCIÓN',
      tag: '[ INGENIERÍA ]',
      desc: 'Domino del ecosistema moderno: React para interfaces reactivas, Astro para el máximo rendimiento estático, GSAP para animaciones fluidas y Tailwind CSS v4.',
    },
  ];

  return (
    <section
      ref={containerRef}
      id="about-section"
      className="relative w-full min-h-screen py-24 md:py-32 flex flex-col justify-center items-center bg-zinc-950 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-950 transition-colors duration-500 overflow-hidden"
    >
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-900 dark:bg-zinc-100 rounded-full blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full px-6 flex flex-col items-start mb-16 relative z-10">
        <span className="about-title font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-3">
          [ SECCIÓN 04 / NOSOTROS ]
        </span>
        <h2 className="about-title text-4xl sm:text-6xl font-display font-black uppercase tracking-tighter">
          GEORDANO MARTÍNEZ BRITO
        </h2>
        <p className="about-title text-zinc-400 dark:text-zinc-500 max-w-2xl text-sm sm:text-base mt-4 font-mono uppercase tracking-wide">
          [ TECNÓLOGO MULTIMEDIA CONSTRUYENDO EXPERIENCIAS DIGITALES QUE ENFRENTAN EL RUIDO DEL MUNDO ]
        </p>
      </div>

      {/* Grid containing cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-6 relative z-10">
        {infoBlocks.map((block, idx) => (
          <div
            key={idx}
            className="about-stagger-item bg-zinc-900 dark:bg-zinc-100 border border-zinc-800 dark:border-zinc-200 p-8 flex flex-col justify-between min-h-[320px] transition-all duration-300 shadow-lg hover:border-zinc-50 dark:hover:border-zinc-950"
          >
            <div className="text-zinc-50 dark:text-zinc-950 mb-8">{block.icon}</div>
            
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 block mb-2">
                {block.tag}
              </span>
              <h3 className="text-xl font-display font-bold tracking-tight uppercase mb-4">
                {block.title}
              </h3>
              <p className="text-sm text-zinc-400 dark:text-zinc-600 leading-relaxed font-sans">
                {block.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
