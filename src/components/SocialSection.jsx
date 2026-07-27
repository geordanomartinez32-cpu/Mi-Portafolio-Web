import React, { useRef, useState, useEffect } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, X } from 'lucide-react';

// Importación de imágenes
import imgProd1 from '../assets/imagenes/post/ProductosComerciales-1.png';
import imgProd2 from '../assets/imagenes/post/ProductosComerciales-2.png';
import imgProd3 from '../assets/imagenes/post/ProductosComerciales-3.png';
import imgProd4 from '../assets/imagenes/post/ProductosComerciales-4.png';
import imgProd5 from '../assets/imagenes/post/ProductosComerciales-5.png';
import imgProd6 from '../assets/imagenes/post/ProductosComerciales-6.png';

import imgAuto1 from '../assets/imagenes/post/autos-1.png';
import imgAuto2 from '../assets/imagenes/post/autos-2.png';
import imgAuto4 from '../assets/imagenes/post/auto-4.png';
import imgAuto5 from '../assets/imagenes/post/auto-5.png';
import imgAuto6 from '../assets/imagenes/post/auto-6.png';
import imgAuto7 from '../assets/imagenes/post/auto-7.png';
import imgAuto8 from '../assets/imagenes/post/auto-8.png';

import imgComida1 from '../assets/imagenes/post/comida-1.png';
import imgComida2 from '../assets/imagenes/post/comida 2.jpg';
import imgComida3 from '../assets/imagenes/post/comida-3.png';
import imgComida4 from '../assets/imagenes/post/comida-4.png';
import imgComida5 from '../assets/imagenes/post/comida-5.png';

export default function SocialSection() {
  const containerRef = useRef(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [gsapLoaded, setGsapLoaded] = useState(false);

  const categories = ['Todos', 'Transporte', 'Comida', 'Productos Comerciales'];

  // Datos de los posts
  const allPosts = [
    { id: 1, category: 'Productos Comerciales', image: imgProd1, copy: "Diseño de producto que destaca. Mostramos la verdadera esencia de tu marca con una dirección de arte impecable. 🚀\n\n#productdesign #commercial #branding", likes: "1,204" },
    { id: 2, category: 'Productos Comerciales', image: imgProd2, copy: "Cada detalle cuenta cuando se trata de presentar tu producto al mundo. Cuidamos la iluminación y la estética para resultados premium. ✨\n\n#marketing #visuals #premium", likes: "856" },
    { id: 3, category: 'Productos Comerciales', image: imgProd3, copy: "Una buena imagen puede duplicar tus ventas. Creando contenido visual que convierte y enamora a tu audiencia. 📈\n\n#ecommerce #sales #contentcreator", likes: "2,341" },
    { id: 4, category: 'Productos Comerciales', image: imgProd4, copy: "Minimalismo y elegancia para resaltar lo que verdaderamente importa: tu producto. Menos ruido, más impacto. 🎯\n\n#minimalism #advertising #design", likes: "942" },
    { id: 5, category: 'Productos Comerciales', image: imgProd5, copy: "Campañas visuales que se quedan en la mente del consumidor. Rompiendo esquemas en la fotografía de producto. 💡\n\n#campaign #creative #photography", likes: "1,512" },
    { id: 6, category: 'Productos Comerciales', image: imgProd6, copy: "El packaging y el entorno perfecto para hacer brillar tu marca. Construyendo identidades visuales sólidas. 📦\n\n#packaging #brandidentity #studio", likes: "1,120" },

    { id: 7, category: 'Transporte', image: imgAuto1, copy: "Velocidad y elegancia. Capturamos la aerodinámica y el espíritu de cada motor. Una experiencia visual a toda marcha. 🏎️\n\n#automotive #cars #speed", likes: "3,402" },
    { id: 8, category: 'Transporte', image: imgAuto2, copy: "Detalles que marcan la diferencia. Interiores de lujo y diseño automotriz que inspiran a recorrer nuevos caminos. 🛣️\n\n#luxurycars #design #details", likes: "2,105" },
    { id: 9, category: 'Transporte', image: imgAuto4, copy: "La carretera es nuestro lienzo. Fotografía automotriz que transmite la verdadera pasión por el volante. 🔥\n\n#road #passion #auto", likes: "4,012" },
    { id: 10, category: 'Transporte', image: imgAuto5, copy: "Fuerza y durabilidad. Mostrando el lado más imponente del transporte moderno. Preparados para cualquier desafío. 🚙\n\n#transport #power #offroad", likes: "1,890" },
    { id: 11, category: 'Transporte', image: imgAuto6, copy: "Clásicos modernos. El balance perfecto entre la ingeniería del pasado y la estética del presente. ⏳\n\n#classiccars #engineering #style", likes: "2,750" },
    { id: 12, category: 'Transporte', image: imgAuto7, copy: "Innovación en movimiento. Diseños aerodinámicos que desafían los límites de la física y la imaginación. ⚡\n\n#innovation #future #aerodynamics", likes: "3,210" },
    { id: 13, category: 'Transporte', image: imgAuto8, copy: "Desde el amanecer hasta el ocaso, cada ruta tiene una historia. Capturando el alma de la máquina. 🌅\n\n#journey #machine #sunset", likes: "1,980" },

    { id: 14, category: 'Comida', image: imgComida1, copy: "El arte de la gastronomía. Colores, texturas y sabores que casi se pueden probar a través de la pantalla. 🍔\n\n#foodporn #gastronomy #delicious", likes: "5,201" },
    { id: 15, category: 'Comida', image: imgComida2, copy: "Frescura en cada ingrediente. Creando composiciones visuales que abren el apetito al primer vistazo. 🥗\n\n#freshfood #healthy #foodphotography", likes: "3,840" },
    { id: 16, category: 'Comida', image: imgComida3, copy: "De la cocina directo a tu mesa (y a tu feed). Fotografía culinaria que resalta la pasión de los chefs. 👨‍🍳\n\n#chef #kitchen #culinaryart", likes: "4,102" },
    { id: 17, category: 'Comida', image: imgComida4, copy: "Postres que enamoran. Capturamos el lado más dulce de la vida con una iluminación impecable. 🍰\n\n#dessert #sweet #bakery", likes: "6,030" },
    { id: 18, category: 'Comida', image: imgComida5, copy: "Tradición y sabor en un solo plato. Cada receta tiene una herencia, y nosotros nos encargamos de mostrarla. 🌮\n\n#tradition #taste #culture", likes: "3,500" },
  ];

  const filteredPosts = activeCategory === 'Todos' 
    ? allPosts 
    : allPosts.filter(post => post.category === activeCategory);

  useEffect(() => {
    let isMounted = true;
    const loadGSAP = async () => {
      const loadScript = (src) => new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        document.head.appendChild(script);
      });

      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js');
      
      if (isMounted) {
        setGsapLoaded(true);
      }
    };
    
    loadGSAP();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (!gsapLoaded || !containerRef.current) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      // Función para animar entrada y levitación
      const animatePosts = () => {
        gsap.killTweensOf('.levitating-post'); // Limpiar animaciones previas por si acaso
        
        gsap.fromTo('.levitating-post',
          { y: 150, opacity: 0, scale: 0.8 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.08,
            ease: "back.out(1.2)",
            onComplete: () => {
              // Iniciar la levitación continua
              gsap.utils.toArray('.levitating-post').forEach((post) => {
                gsap.to(post, {
                  y: () => -10 - Math.random() * 20,
                  rotation: () => -3 + Math.random() * 6,
                  duration: () => 2.5 + Math.random() * 2,
                  yoyo: true,
                  repeat: -1,
                  ease: "sine.inOut",
                  delay: () => Math.random() * 1.5
                });
              });
            }
          }
        );
      };

      // Si el elemento ya está en el viewport (por ej. al cambiar de categoría)
      // animamos directamente. Si no, usamos ScrollTrigger.
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        animatePosts();
      } else {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top 75%",
          onEnter: () => animatePosts(),
          once: true
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [gsapLoaded, activeCategory]);

  return (
    <>
      <section
        ref={containerRef}
        id="social-section"
        className="relative w-full min-h-screen py-24 md:py-32 flex flex-col items-center bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors duration-500 overflow-hidden"
      >
        {/* Filtro de ruido */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

        <div className="max-w-7xl mx-auto w-full px-6 flex flex-col items-center mb-12 text-center relative z-10">
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3 block">
            [ SECCIÓN 02 / CREACIÓN DE CONTENIDO ]
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6">
            Posts en Redes
          </h2>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto text-zinc-600 dark:text-zinc-400 mb-10">
            Explora nuestro portafolio de piezas digitales. Filtra por categoría y descubre el impacto de cada publicación.
          </p>

          {/* Botones de Categorías */}
          <div className="flex flex-wrap justify-center gap-3 w-full max-w-4xl">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-zinc-950 text-white dark:bg-zinc-50 dark:text-black shadow-lg scale-105' 
                    : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600 hover:scale-105'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Contenedor de Posts en Grid/Flex */}
        <div className="relative w-full max-w-7xl mx-auto z-10 px-6 pb-20">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {filteredPosts.map((post) => (
              <div 
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="levitating-post relative cursor-pointer w-[45%] sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-2xl shadow-xl hover:z-20 border border-zinc-200 dark:border-zinc-800 shadow-zinc-300/50 dark:shadow-black/50 overflow-hidden group aspect-square flex-shrink-0"
              >
                <img 
                  src={post.image.src ? post.image.src : post.image} 
                  alt={post.category} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Overlay Hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 text-white backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 font-bold"><Heart className="fill-white w-5 h-5" /> {post.likes}</div>
                    <div className="flex items-center gap-2 font-bold"><MessageCircle className="fill-white w-5 h-5" /> 24</div>
                  </div>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium backdrop-blur-md">{post.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selectedPost && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 text-zinc-950 dark:text-zinc-50">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={() => setSelectedPost(null)}
          ></div>
          
          <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden rounded-2xl shadow-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 animate-in fade-in zoom-in-95 duration-300">
            
            <button onClick={() => setSelectedPost(null)} className="absolute top-4 right-4 z-50 md:hidden p-2 bg-black/50 rounded-full text-white">
              <X size={20} />
            </button>

            {/* Imagen Izquierda */}
            <div className="w-full md:w-3/5 aspect-square md:aspect-auto md:h-[700px] bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden">
              <img 
                src={selectedPost.image.src ? selectedPost.image.src : selectedPost.image} 
                alt="Post detallado" 
                className="w-full h-full object-cover md:object-contain" 
              />
            </div>
            
            {/* Contenido Derecha */}
            <div className="w-full md:w-2/5 flex flex-col h-[50vh] md:h-[700px]">
              
              {/* Header Modal */}
              <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs bg-zinc-950 dark:bg-zinc-50 text-white dark:text-black">GM</div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm leading-none">geordanomartinez</span>
                    <span className="text-[10px] text-zinc-500 mt-1">{selectedPost.category}</span>
                  </div>
                </div>
                <MoreHorizontal size={20} className="cursor-pointer text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200" />
              </div>

              {/* Copy / Comentarios */}
              <div className="flex-1 p-5 overflow-y-auto custom-scrollbar">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs bg-zinc-950 dark:bg-zinc-50 text-white dark:text-black">GM</div>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <span className="font-bold mr-2 text-zinc-950 dark:text-white">geordanomartinez</span>
                    {selectedPost.copy}
                  </p>
                </div>
              </div>

              {/* Acciones */}
              <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 shrink-0 bg-zinc-50 dark:bg-zinc-900/50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-4">
                    <Heart size={24} className="hover:text-zinc-500 cursor-pointer transition-colors" />
                    <MessageCircle size={24} className="hover:text-zinc-500 cursor-pointer transition-colors" />
                    <Send size={24} className="hover:text-zinc-500 cursor-pointer transition-colors" />
                  </div>
                  <Bookmark size={24} className="hover:text-zinc-500 cursor-pointer transition-colors" />
                </div>
                <p className="font-bold text-sm mb-1">{selectedPost.likes} Me gusta</p>
                <p className="text-[10px] tracking-wide font-medium text-zinc-400 dark:text-zinc-500">HACE 2 DÍAS</p>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}