import { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';

const Eventos = () => {
  const [posterActivo, setPosterActivo] = useState(null);

  useEffect(() => {
    if (posterActivo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [posterActivo]);

  const eventoPrincipal = {
    id: 1,
    titulo: "Lanzamiento oficial: Somos del Mundo",
    fecha: "Lunes 26 de Enero",
    hora: "4:00 p.m.",
    lugar: "Casa del Libro Total",
    direccion: "Calle 35 # 9-81 Centro, Bucaramanga",
    descripcion: "Acompáñanos en una tarde especial donde la literatura y la identidad se encuentran. Jenny Montoya presenta su obra más reciente en un espacio íntimo de charla y firma de libros.",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Casa+del+Libro+Total+Bucaramanga",
    imagenPoster: "/lanzamiento-poster.png" 
  };

  const eventosSecundarios = [];

  return (
    <section id="eventos" className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* ENCABEZADO UNIFICADO */}
        <header className="mb-20 text-center">
          <p className="text-somos-cyan font-bold tracking-[0.5em] text-[10px] uppercase mb-4">Agenda Cultural</p>
          {/* Cambiamos font-serif por font-handwriting para coherencia */}
          <h2 className="text-somos-dark text-6xl md:text-7xl font-handwriting">Próximos Encuentros</h2>
          <div className="h-px w-24 bg-somos-cyan/30 mx-auto mt-8"></div>
        </header>

        {/* EVENTO DESTACADO */}
        <div className="bg-white border border-stone-100 shadow-xl rounded-sm overflow-hidden flex flex-col lg:flex-row mb-20">
          
          <div 
            className="lg:w-3/5 h-[500px] lg:h-[700px] overflow-hidden cursor-zoom-in relative group"
            onClick={() => setPosterActivo(eventoPrincipal.imagenPoster)}
          >
            <img 
              src={eventoPrincipal.imagenPoster} 
              alt="Póster oficial" 
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-somos-dark/5 group-hover:bg-transparent transition-colors" />
          </div>

          <div className="lg:w-2/5 p-10 lg:p-16 flex flex-col justify-center bg-white">
            <span className="text-somos-cyan font-bold tracking-[0.4em] text-[10px] uppercase mb-6 block">
              Evento Principal
            </span>
            
            {/* Título con la fuente de la marca */}
            <h3 className="text-somos-dark text-4xl lg:text-5xl font-handwriting mb-8 leading-tight">
              {eventoPrincipal.titulo}
            </h3>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4 text-slate-600">
                <div className="text-somos-cyan mt-1">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-somos-dark font-bold text-base">{eventoPrincipal.fecha}</p>
                  <p className="text-[11px] uppercase tracking-widest opacity-60">{eventoPrincipal.hora}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 text-slate-600">
                <div className="text-somos-cyan mt-1">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-somos-dark font-bold text-base">{eventoPrincipal.lugar}</p>
                  <p className="text-xs font-light italic">{eventoPrincipal.direccion}</p>
                </div>
              </div>
            </div>

            <p className="text-slate-500 font-light leading-relaxed mb-12 border-l-2 border-somos-cyan/20 pl-6 italic text-sm">
              "{eventoPrincipal.descripcion}"
            </p>

            <div className="flex flex-col gap-4">
              <a 
                href={eventoPrincipal.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-somos-dark text-white text-center py-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-somos-cyan transition-all duration-500 shadow-xl shadow-somos-dark/10"
              >
                Cómo llegar
              </a>
              <button 
                onClick={() => setPosterActivo(eventoPrincipal.imagenPoster)}
                className="w-full border border-stone-200 text-somos-dark py-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:border-somos-cyan hover:text-somos-cyan transition-all duration-500"
              >
                Ver Invitación
              </button>
            </div>
          </div>
        </div>

        {/* GRID SECUNDARIO */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {eventosSecundarios.map((ev) => (
            <EventCard 
              key={ev.id}
              {...ev}
              onOpen={() => setPosterActivo(ev.imagenPoster)}
            />
          ))}
        </div>
      </div>

      {/* MODAL / OVERLAY */}
      {posterActivo && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-somos-dark/95 backdrop-blur-md p-4 md:p-8 cursor-zoom-out"
          onClick={() => setPosterActivo(null)}
        >
          <div className="relative max-h-full max-w-full flex flex-col items-center">
            <button 
              className="absolute -top-12 right-0 md:-right-12 text-white hover:text-somos-cyan transition-colors p-2"
              onClick={() => setPosterActivo(null)}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <img 
              src={posterActivo} 
              className="shadow-2xl border-[6px] md:border-[12px] border-white object-contain max-h-[85vh] w-auto h-auto rounded-sm animate-in zoom-in duration-300"
              onClick={(e) => e.stopPropagation()} 
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Eventos;