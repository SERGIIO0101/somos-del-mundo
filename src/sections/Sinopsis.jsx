import React from 'react';

const Sinopsis = () => {
  return (
    <section id="la-obra" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">

        {/* ENCABEZADO DE SECCIÓN */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-[1px] w-8 bg-somos-cyan/40"></span>
            <span className="text-[10px] uppercase tracking-[0.5em] text-somos-cyan font-bold">
              Proyecto Editorial
            </span>
            <span className="h-[1px] w-8 bg-somos-cyan/40"></span>
          </div>

          <h2 className="text-6xl md:text-8xl font-handwriting text-somos-dark leading-none">
            #SomosdelMundo
          </h2>

          <p className="mt-8 text-slate-500 font-light leading-relaxed text-lg">
            Una obra que acompaña los procesos de migración externa e interna, desde una mirada psicológica y profundamente humana.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* LADO IZQUIERDO: EL LIBRO */}
          <div className="flex justify-center md:justify-end">
            <div className="relative group max-w-sm w-full">
              {/* Sombra suave de fondo */}
              <div className="absolute -inset-10 bg-somos-cyan/5 rounded-full blur-3xl opacity-60"></div>

              <div className="relative bg-white shadow-2xl rounded-sm overflow-hidden border border-stone-100 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="relative flex items-center">
                  <img 
                    src="/portada-libro.jpg" 
                    alt="Portada del libro Somos del Mundo" 
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/600x850?text=Somos+del+Mundo";
                    }}
                  />

                  {/* Lomo del libro con la marca */}
                  <div className="absolute right-0 top-0 bottom-0 w-8 md:w-10 bg-somos-dark flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold rotate-90 tracking-[0.3em] uppercase opacity-70 whitespace-nowrap">
                      Jenny Montoya — Autora
                    </span>
                  </div>
                </div>
              </div>

              {/* Badge de Edición */}
              <div className="absolute -bottom-6 -left-6 bg-somos-dark text-white p-6 rounded-sm shadow-2xl hidden md:block">
                <p className="text-[9px] uppercase tracking-widest font-bold text-somos-cyan mb-1">
                  Edición
                </p>
                <p className="text-sm font-light">
                  Bilingüe · 2024
                </p>
              </div>
            </div>
          </div>

          {/* LADO DERECHO: TEXTO EDITORIAL */}
          <div className="space-y-10 pt-4 text-slate-600 leading-relaxed text-lg font-light">

            <p className="text-2xl text-somos-dark font-handwriting leading-tight">
              “Escribir Somos del Mundo fue como volver a migrar… pero esta vez, hacia adentro.”
            </p>

            <div className="space-y-5 text-base md:text-lg">
              <p>
                Este libro nació del reencuentro con los miedos, los duelos y los comienzos que atraviesan a toda persona que migra. 
                Fue escrito mientras enseñaba a mis hijos a soltar con propósito y a comprender que pertenecer no siempre depende de un territorio.
              </p>

              <p>
                Somos del Mundo combina vivencias reales, ejercicios terapéuticos y testimonios. No es solo mi historia; es la historia de quienes buscan pertenecer incluso cuando el hogar queda lejos.
              </p>
            </div>

            {/* INFO DE ENVÍOS - Más sutil */}
            <div className="bg-stone-50 border-l-2 border-somos-cyan/30 p-8 rounded-sm text-slate-600 space-y-4 text-sm italic">
               <p className="font-bold text-somos-dark not-italic uppercase tracking-widest text-[10px]">
                  Disponibilidad y Envíos
               </p>
               <p>
                  Preventa exclusiva con dedicatoria personalizada. Envíos a Panamá, República Dominicana, Colombia, Bahamas y Líbano.
               </p>
               <p className="text-somos-cyan font-medium not-italic">
                  Próximamente disponible en Amazon.
               </p>
            </div>

            <div className="pt-6 flex flex-wrap gap-6">
              <a
                href="#adquirir"
                className="inline-block px-12 py-5 bg-somos-dark text-white text-[10px] uppercase tracking-[0.3em] font-bold rounded-full hover:bg-somos-cyan transition-all shadow-xl shadow-somos-dark/10"
              >
                Adquirir obra
              </a>

              <a
                href="/Sinopsis_SomosDelMundo_JennyMontoya.pdf"
                target="_blank"
                className="inline-block px-10 py-5 border border-stone-200 text-slate-400 text-[10px] uppercase tracking-[0.3em] font-bold rounded-full hover:border-somos-cyan hover:text-somos-cyan transition-all"
              >
                Descargar sinopsis
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Sinopsis;
