import React from 'react';

const Contacto = () => {
  return (
    <section id="contacto" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <span className="text-cyan-400 uppercase tracking-[0.4em] text-[10px] font-bold">Colaboraciones y Consultas</span>
        <h2 className="text-5xl font-serif mt-6 mb-8" style={{ fontFamily: 'Caveat, cursive' }}>
          Construyamos puentes
        </h2>
        <p className="text-slate-400 mb-12 text-lg font-light leading-relaxed">
          ¿Interesado en una pericia grafológica, consulta clínica o una conferencia? 
          Estoy disponible para proyectos internacionales y sesiones virtuales.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <a href="mailto:jenny@ejemplo.com" className="px-10 py-4 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all rounded-full text-xs uppercase tracking-widest font-bold">
            Enviar Email
          </a>
          <a href="#" className="px-10 py-4 bg-cyan-600 hover:bg-cyan-500 transition-all rounded-full text-xs uppercase tracking-widest font-bold">
            Agendar Cita
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contacto;