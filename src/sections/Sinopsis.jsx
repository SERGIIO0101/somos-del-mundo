import React from 'react';

const Sinopsis = () => {
  return (
    <section id="la-obra" className="py-24 bg-slate-50/50 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">

        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-cyan-500"></span>
            <span className="text-[10px] uppercase tracking-[0.5em] text-cyan-600 font-bold">
              Proyecto Editorial
            </span>
            <span className="h-[1px] w-8 bg-cyan-500"></span>
          </div>

          <h2 className="text-5xl md:text-6xl font-serif text-slate-900" style={{ fontFamily: 'Caveat, cursive' }}>
            #SomosdelMundo
          </h2>

          <p className="mt-6 text-slate-500 font-light leading-relaxed">
            Una obra que acompaña los procesos de migración externa e interna, desde una mirada psicológica y profundamente humana.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          <div className="flex justify-center md:justify-end">
            <div className="relative group max-w-sm w-full">
              <div className="absolute -inset-4 bg-slate-200 rounded-3xl blur-2xl opacity-40"></div>

              <div className="relative bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-100">
                <div className="relative flex items-center">
                  <img 
                    src="/portada-libro.jpg" 
                    alt="Portada del libro Somos del Mundo" 
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/600x400?text=Portada+no+disponible";
                    }}
                  />

                  <div className="absolute right-0 top-0 bottom-0 w-8 md:w-10 bg-cyan-600 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold rotate-90 tracking-[0.3em] uppercase opacity-90">
                      Jenny Montoya
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-6 rounded-2xl shadow-xl hidden md:block">
                <p className="text-[9px] uppercase tracking-widest font-bold text-cyan-400 mb-1">
                  Edición
                </p>
                <p className="text-sm font-medium">
                  Bilingüe · 2024
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10 pt-4 text-slate-600 leading-relaxed text-lg font-light">

            <p className="text-2xl text-slate-800 font-serif italic leading-snug">
              “Escribir Somos del Mundo fue como volver a migrar… pero esta vez, hacia adentro.”
            </p>

            <div className="space-y-5">
              <p>
                Este libro nació del reencuentro con los miedos, los duelos y los comienzos que atraviesan a toda persona que migra.
                Fue escrito mientras enseñaba a mis hijos a soltar con propósito, a construir hogar en movimiento y a comprender
                que pertenecer no siempre depende de un territorio.
              </p>

              <p>
                Hubo cansancio, dudas, tropiezos y momentos de quiebre. También hubo claridad, coherencia y una voz que finalmente
                encontró su forma. La historia, la imagen y las emociones comenzaron a alinearse.
              </p>

              <p>
                Somos del Mundo combina vivencias reales, ejercicios terapéuticos y testimonios de migrantes que se atrevieron
                a empezar de nuevo. No es solo mi historia; es la historia de quienes buscan pertenecer incluso cuando el hogar
                queda lejos.
              </p>
            </div>

            <div className="bg-cyan-50 border-l-4 border-cyan-400 p-6 rounded-xl text-slate-700 space-y-3 text-sm">
               <p>
                  Disponible en preventa exclusiva con dedicatoria personalizada y envío gratuito por tiempo limitado.
              </p>
              <p>
                  Envíos a Panamá, República Dominicana, Colombia, Bahamas y Líbano.
              </p>
              <p>
                  Próximamente disponible en Amazon para envíos internacionales.
              </p>
            </div>


            <div className="pt-6 flex flex-wrap gap-4">

  {/* CTA principal */}
  <a
    href="#adquirir"
    className="inline-block px-12 py-4 bg-slate-900 text-white text-[10px] uppercase tracking-[0.2em] font-bold rounded-full hover:bg-cyan-600 transition-all shadow-lg"
  >
    Adquirir obra
  </a>

  {/* CTA secundario */}
  <a
    href="/Sinopsis_SomosDelMundo_JennyMontoya.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block px-10 py-4 border border-slate-300 text-slate-600 text-[10px] uppercase tracking-[0.2em] font-bold rounded-full hover:border-cyan-500 hover:text-cyan-600 transition-all"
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
