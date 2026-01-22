import React from 'react';

const Contacto = () => {
  return (
    <section id="contacto" className="py-24 bg-somos-dark text-white overflow-hidden relative">
      {/* Elemento decorativo sutil de fondo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-somos-cyan/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <div className="flex justify-center items-center gap-3 mb-6">
          <span className="h-[1px] w-8 bg-somos-cyan/30"></span>
          <span className="text-somos-cyan uppercase tracking-[0.5em] text-[10px] font-bold">
            Colaboraciones y Consultas
          </span>
          <span className="h-[1px] w-8 bg-somos-cyan/30"></span>
        </div>

        <h2 className="text-6xl md:text-8xl font-handwriting mt-6 mb-8 text-white leading-none">
          Construyamos puentes
        </h2>

        <p className="text-slate-300 mb-12 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto italic">
          ¿Interesada en una pericia grafológica, consulta clínica o una conferencia? 
          Estoy disponible para proyectos internacionales y sesiones virtuales.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {/* BOTÓN PRINCIPAL: WHATSAPP */}
          <a 
            href="https://wa.me/tu_numero_aqui" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-12 py-5 bg-somos-cyan text-somos-dark rounded-full text-[11px] font-bold uppercase tracking-[0.3em] overflow-hidden transition-all hover:scale-105 shadow-2xl active:scale-95 flex items-center gap-3"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            Agendar por WhatsApp
          </a>

          {/* ENLACE INSTAGRAM */}
          <a 
            href="https://www.instagram.com/by.jennymontoya/" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold text-white hover:text-somos-cyan transition-colors py-4 border-b border-white/10 hover:border-somos-cyan"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Seguir en Instagram
          </a>
        </div>

        {/* Info adicional sutil */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-[9px] uppercase tracking-[0.2em] text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <span className="text-somos-cyan">•</span> Atención Global Online
          </div>
          <div className="flex items-center gap-2">
            <span className="text-somos-cyan">•</span> Consultoría en Español e Inglés
          </div>
          <div className="flex items-center gap-2">
            <span className="text-somos-cyan">•</span> Basada en Bucaramanga, Colombia
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;