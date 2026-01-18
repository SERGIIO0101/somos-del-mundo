import React from 'react';

const Autora = () => {
  return (
    <section id="sobre-mi" className="py-24 bg-white overflow-hidden relative min-h-[80vh] flex items-center">
      <div 
        className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none" 
        style={{ 
          backgroundImage: 'url(/mapa-mundo-sutil.png)', 
          backgroundSize: 'contain', 
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat' 
        }}
      ></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">

          {/* Imagen de la autora */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-6 border border-somos-cyan/10 rounded-full animate-pulse-slow"></div>
              <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white relative z-10">
                <img 
                  src="/jenny-perfil.jpg" 
                  alt="Jenny Montoya" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/600x600?text=Jenny+Montoya"; }}
                />
              </div>
              <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 bg-white p-4 rounded-full shadow-xl z-20 animate-float border border-slate-50">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="1.5">
                  <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z"></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Texto sobre la autora */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start px-4 md:px-0">
            <div className="max-w-xl space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-12 bg-somos-cyan"></span>
                  <span className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-somos-cyan font-bold">
                    Trayectoria y Vida
                  </span>
                </div>
                <h2 className="text-5xl md:text-7xl font-handwriting text-somos-dark leading-[1.1]">
                  Jenny Montoya
                </h2>
              </div>

              <div className="space-y-6 text-slate-600 leading-relaxed text-base md:text-lg font-light text-pretty">
                <p>
                  Psicóloga y perito grafóloga, he dedicado mi vida a explorar cómo la escritura y la expresión personal revelan nuestra identidad más profunda. Nací en Colombia, y mi camino me ha llevado a vivir en cuatro países distintos, experiencias que han moldeado mi mirada sobre la migración, el duelo y la resiliencia.
                </p>
                
                <p>
                  Como madre de cuatro hijos, cada uno nacido en una nación diferente, he aprendido que la pertenencia no se encuentra en un lugar, sino en la construcción diaria de la identidad. Esta vivencia me inspiró a escribir <strong>#SomosdelMundo</strong>, un libro que acompaña a quienes transitan entre culturas y fronteras.
                </p>

                <p>
                  Mi trabajo integra la observación técnica de la escritura con la empatía clínica, buscando guiar a las personas en procesos de autoexploración y sanación. Además, ofrezco conferencias y talleres que promueven el empoderamiento y la reconstrucción de la identidad en contextos multiculturales.
                </p>

                <div className="relative py-4 pl-6 border-l-2 border-somos-cyan/30">
                  <p className="italic text-slate-500 text-xl leading-relaxed">
                    "Sanar es reconocer cada capítulo de nuestra historia y abrazar lo que nos hace únicos, sin importar las fronteras."
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Frase adicional inspiradora */}
        <div className="bg-slate-50 p-8 rounded-3xl border-l-4 border-somos-cyan mt-10">
          <p className="font-serif text-xl text-slate-700 leading-relaxed italic">
            "Mi consultorio no tiene paredes fijas porque el dolor de la distancia tampoco las tiene. Mi vida es el reflejo de lo que enseño: que la identidad se construye cada día, en cualquier lugar."
          </p>
          <div className="mt-4 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-slate-300"></div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
              Madre, Migrante, Psicóloga y Escritora
            </p>
          </div>
        </div>

        {/* Cifras de autoridad */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-slate-100">
          <div className="text-center">
            <div className="text-4xl font-serif text-somos-dark mb-1">15+</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Años de Clínica</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-serif text-somos-dark mb-1">4</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Países Vividos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-serif text-somos-dark mb-1">1</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Libro Publicado</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-serif text-somos-dark mb-1">Global</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Atención Online</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Autora;

