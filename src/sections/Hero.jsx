import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / 50;
    const y = (clientY - window.innerHeight / 2) / 50;
    setOffset({ x, y });
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center bg-white px-6 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute top-[20%] left-[15%] md:left-[25%] opacity-40 z-20 transition-transform duration-100 ease-out"
          style={{ 
            transform: `translate(${offset.x * -1.5}px, ${offset.y * -1.5}px) rotate(${offset.x * 0.5}deg)` 
          }}
        >
          <div className="animate-float">
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-somos-cyan">
              <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>
          </div>
        </div>

        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-somos-cyan/10 rounded-full transition-transform duration-500"
          style={{ transform: `translate(calc(-50% + ${offset.x * 0.5}px), calc(-50% + ${offset.y * 0.5}px))` }}
        ></div>
      </div>

      {/* Ajuste: pt-32 para que el contenido no quede debajo de la Navbar */}
      <div className="max-w-5xl text-center relative z-10 pt-32 md:pt-20">
        <div className="inline-block mb-8 px-4 py-1.5 border border-somos-cyan/20 rounded-full bg-somos-cyan/5">
          <span className="text-[10px] uppercase tracking-[0.4em] text-somos-cyan font-bold">
            Psicóloga • Madre • Ciudadana del Mundo
          </span>
        </div>

        <h1 
          className="font-handwriting text-8xl md:text-[10rem] lg:text-[12rem] text-somos-dark leading-none mb-8"
        >
          Jenny Montoya
        </h1>

        <div className="max-w-3xl mx-auto mb-10">
          <p className="text-xl md:text-3xl text-slate-600 font-light leading-relaxed">
            Especialista en acompañar a quienes habitan entre culturas y fronteras, guiando procesos de <span className="text-somos-dark font-semibold">identidad, resiliencia y pertenencia</span>.
          </p>
        </div>

        <p className="text-[9px] uppercase tracking-[0.8em] text-slate-500 mb-12">
          Transformando distancias en raíces
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-12">
          <a href="#sobre-mi" className="text-[10px] font-bold tracking-[0.4em] text-slate-400 hover:text-somos-cyan transition-colors uppercase py-2">
            Trayectoria
          </a>

          <a 
            href="#la-obra" 
            className="group relative px-14 py-6 bg-somos-dark text-white rounded-full text-[11px] font-bold uppercase tracking-[0.3em] overflow-hidden transition-all hover:scale-105 shadow-2xl active:scale-95 inline-block text-center"
          >
            <span className="relative z-10">Explorar la Obra</span>
            <div className="absolute inset-0 bg-somos-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
          </a>

          <a href="#contacto" className="text-[10px] font-bold tracking-[0.4em] text-slate-400 hover:text-somos-cyan transition-colors uppercase py-2">
            Contacto
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 text-center w-full opacity-30">
        <p className="text-[9px] uppercase tracking-[0.8em] text-slate-500">
          La identidad no es un lugar, es un viaje
        </p>
      </div>
    </section>
  );
};

export default Hero;