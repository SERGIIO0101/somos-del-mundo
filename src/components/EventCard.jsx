import React from 'react';

const EventCard = ({ titulo, fecha, hora, descripcion, imagenMiniatura, tipo, onOpen }) => {
  return (
    <article className="group flex flex-col bg-white border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500 rounded-sm overflow-hidden">
      
      {/* Contenedor de Imagen / Miniatura */}
      <div 
        className="relative h-64 overflow-hidden cursor-pointer"
        onClick={onOpen}
      >
        {/* Badge de Categoría */}
        {tipo && (
          <div className="absolute top-4 left-4 z-10 bg-[#3A8D91] text-white text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 shadow-md">
            {tipo}
          </div>
        )}
        
        {/* Overlay sutil al hacer hover */}
        <div className="absolute inset-0 bg-[#1F2937]/0 group-hover:bg-[#1F2937]/10 transition-colors duration-500 z-10" />
        
        <img 
          src={imagenMiniatura} 
          alt={titulo} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Indicador visual de "Ver más" */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
          <span className="bg-white/90 text-[#1F2937] px-4 py-2 text-[10px] font-bold uppercase tracking-widest shadow-lg">
            Ver Invitación
          </span>
        </div>
      </div>

      {/* Contenido de la Tarjeta */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-[#3A8D91]"></span>
          <p className="text-[#3A8D91] text-[10px] font-bold uppercase tracking-[0.3em]">
            {fecha} — {hora}
          </p>
        </div>

        <h3 className="text-[#1F2937] text-2xl font-serif mb-4 leading-snug group-hover:text-[#3A8D91] transition-colors">
          {titulo}
        </h3>

        <p className="text-gray-500 text-sm font-light leading-relaxed mb-8 flex-grow">
          {descripcion}
        </p>

        {/* Botón de acción */}
        <button 
          onClick={onOpen}
          className="w-full py-4 bg-transparent border border-[#1F2937] text-[#1F2937] text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-[#1F2937] hover:text-white transition-all duration-300"
        >
          Detalles del Evento
        </button>
      </div>
    </article>
  );
};

export default EventCard;