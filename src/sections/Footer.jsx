import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12 items-center border-b border-white/10 pb-12">
          
          {/* Columna 1: Branding */}
          <div className="text-center md:text-left">
            <h3 className="font-handwriting text-4xl text-cyan-400 mb-2" style={{ fontFamily: 'Caveat, cursive' }}>
              Jenny Montoya
            </h3>
            <p className="text-slate-400 text-xs uppercase tracking-[0.3em]">
              Psicóloga & Autora
            </p>
          </div>

          {/* Columna 2: Navegación Rápida */}
          <div className="flex justify-center gap-8 text-[10px] font-bold tracking-widest uppercase">
            <a href="#inicio" className="hover:text-cyan-400 transition-colors">Inicio</a>
            <a href="#sobre-mi" className="hover:text-cyan-400 transition-colors">Trayectoria</a>
            <a href="#la-obra" className="hover:text-cyan-400 transition-colors">La Obra</a>
          </div>

          {/* Columna 3: Redes Sociales (Iconos Limpios) */}
          <div className="flex justify-center md:justify-end gap-6">
            {/* Instagram */}
            <a href="#" className="text-white hover:text-cyan-400 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="text-white hover:text-cyan-400 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            {/* Mail */}
            <a href="#" className="text-white hover:text-cyan-400 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] tracking-widest uppercase">
          <p>© {currentYear} Jenny Montoya. Todos los derechos reservados.</p>
          <p className="font-bold text-slate-400">#SomosdelMundo</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;