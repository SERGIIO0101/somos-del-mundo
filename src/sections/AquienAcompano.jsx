import React from 'react';

const AQuienAcompano = () => {
  const perfiles = [
    {
      titulo: "Personas en procesos migratorios",
      descripcion:
        "Acompaño a quienes han migrado de país y a quienes han vivido migraciones internas profundas. Personas que enfrentan el duelo por lo dejado atrás mientras construyen pertenencia en un nuevo contexto."
    },
    {
      titulo: "Mujeres en transición vital",
      descripcion:
        "Mujeres que atraviesan cambios significativos: maternidad, separaciones, reconstrucción personal o proyectos de vida en movimiento."
    },
    {
      titulo: "Familias en transformación",
      descripcion:
        "Familias que buscan adaptarse a nuevos entornos culturales y emocionales, fortaleciendo la comunicación y el sentido de hogar en medio del cambio."
    },
    {
      titulo: "Personas en búsqueda de sentido",
      descripcion:
        "Acompaño procesos de introspección profunda cuando surge la necesidad de comprender quién se es hoy y qué se desea reconstruir."
    }
  ];

  return (
    <section id="a-quien-acompano" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">

        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-somos-cyan"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-somos-cyan font-bold">
              Acompañamiento
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-handwriting text-somos-dark mt-6 mb-8">
            A quién acompaño
          </h2>
          <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed text-pretty italic">
            "No acompaño desde etiquetas, sino desde la historia y la experiencia singular de cada vida."
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {perfiles.map((perfil, index) => (
            <div
              key={index}
              className="group relative pl-8 border-l border-stone-100 hover:border-somos-cyan transition-colors duration-500"
            >
              <h3 className="text-3xl md:text-4xl font-handwriting text-somos-dark mb-4 group-hover:text-somos-cyan transition-colors">
                {perfil.titulo}
              </h3>
              <p className="text-slate-500 leading-relaxed font-light text-base">
                {perfil.descripcion}
              </p>
            </div>
          ))}
        </div>

        {/* Cierre de sección sutil */}
        <div className="mt-24 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold">
            Sesiones presenciales y virtuales • Horarios flexibles
          </p>
        </div>

      </div>
    </section>
  );
};

export default AQuienAcompano;