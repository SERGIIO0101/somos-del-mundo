import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Trayectoria', href: '#sobre-mi' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'La Obra', href: '#la-obra' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-lg shadow-sm py-3' 
        : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* BLOQUE DE MARCA */}
        <div className="flex flex-col">
          <div className={`font-handwriting transition-all duration-500 ${
            scrolled ? 'text-2xl' : 'text-3xl'
          } text-somos-dark`}>
            Jenny Montoya
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[8px] uppercase tracking-[0.3em] text-somos-cyan font-bold">Psicóloga</span>
            <span className="w-1.5 h-px bg-stone-300"></span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-somos-cyan font-bold">Madre</span>
            <span className="w-1.5 h-px bg-stone-300"></span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-somos-cyan font-bold whitespace-nowrap">Ciudadana del mundo</span>
          </div>
        </div>

        {/* NAVEGACIÓN CENTRAL */}
        <div className="hidden lg:flex gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-500 hover:text-somos-cyan transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* ACCIONES DERECHA */}
        <div className="flex items-center gap-6">
          {/* INSTAGRAM */}
          <a 
            href="https://www.instagram.com/by.jennymontoya/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-somos-dark hover:text-somos-cyan transition-colors duration-300"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* WHATSAPP */}
          <a 
            href="https://wa.me/+573134170694" 
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-[9px] border border-somos-cyan/40 text-somos-cyan px-6 py-2.5 rounded-full font-bold uppercase tracking-[0.2em] hover:bg-somos-cyan hover:text-white transition-all duration-300"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            Contacto
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;