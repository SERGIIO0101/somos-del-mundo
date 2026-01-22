import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const linkedInUrl = "https://www.linkedin.com/in/jenny-montoya-🍃-26b528299";
  const tiktokUrl = "https://www.tiktok.com/@psic.jennymontoya";
  const instagramUrl = "https://www.instagram.com/by.jennymontoya/";
  const facebookUrl = "https://www.facebook.com/by.jennymontoya/";

  return (
    <footer className="bg-somos-dark text-white py-16 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12 items-center border-b border-white/10 pb-12">
          
          {/* Columna 1: Branding */}
          <div className="text-center md:text-left">
            <h3 className="font-handwriting text-4xl text-somos-cyan mb-2">
              Jenny Montoya
            </h3>
            <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] font-bold">
              Psicóloga • Madre • Autora
            </p>
          </div>

          {/* Columna 2: Navegación Rápida */}
          <div className="flex justify-center gap-8 text-[9px] font-bold tracking-[0.3em] uppercase text-slate-400">
            <a href="#inicio" className="hover:text-somos-cyan transition-colors">Inicio</a>
            <a href="#sobre-mi" className="hover:text-somos-cyan transition-colors">Trayectoria</a>
            <a href="#la-obra" className="hover:text-somos-cyan transition-colors">La Obra</a>
            <a href="#contacto" className="hover:text-somos-cyan transition-colors">Contacto</a>
          </div>

          {/* Columna 3: Redes Sociales (Ajustadas a 5 iconos) */}
          <div className="flex justify-center md:justify-end gap-4 sm:gap-6">
            {/* Facebook */}
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-somos-cyan transition-colors p-1" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>

            {/* Instagram */}
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-somos-cyan transition-colors p-1" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            {/* TikTok */}
            <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-somos-cyan transition-colors p-1" aria-label="TikTok">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
              </svg>
            </a>

            {/* LinkedIn */}
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-somos-cyan transition-colors p-1" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>

            {/* WhatsApp */}
            <a href="https://wa.me/tu_numero_aqui" target="_blank" rel="noopener noreferrer" className="text-white hover:text-somos-cyan transition-colors p-1" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright y Cierre */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-600 text-[9px] tracking-[0.4em] uppercase font-bold text-center md:text-left">
          <p>© {currentYear} Jenny Montoya. Todos los derechos reservados.</p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <span className="text-somos-cyan">#SomosdelMundo</span>
            <span className="hidden md:block w-1 h-1 bg-slate-800 rounded-full"></span>
            <span className="text-slate-700 italic lowercase tracking-normal">@by.jennymontoya</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;