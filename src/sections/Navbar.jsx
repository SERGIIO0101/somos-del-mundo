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
        ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3' 
        : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="font-handwriting text-3xl text-somos-dark">
          Jenny Montoya
        </div>

        <div className="hidden md:flex gap-10">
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

        <a 
          href="mailto:contacto@jennymontoya.com"
          className="text-[9px] border border-somos-cyan/40 text-somos-cyan px-6 py-2 rounded-full font-bold uppercase tracking-[0.2em] hover:bg-somos-cyan hover:text-white hover:border-somos-cyan transition-all duration-300 shadow-sm shadow-somos-cyan/10"
        >
          Contacto
        </a>
      </div>
    </nav>
  );
};

export default Navbar;