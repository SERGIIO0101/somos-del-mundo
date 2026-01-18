import React from 'react';

const AQuienAcompano = () => {
  const perfiles = [
    {
      titulo: "Personas en procesos migratorios",
      descripcion:
        "Acompaño a quienes han migrado de país y a quienes han vivido migraciones internas profundas. Personas que enfrentan el duelo por lo dejado atrás mientras intentan construir pertenencia en un nuevo contexto."
    },
    {
      titulo: "Mujeres en transición vital",
      descripcion:
        "Mujeres que atraviesan cambios significativos: maternidad, separaciones, reconstrucción personal, redefinición de identidad o proyectos de vida en movimiento."
    },
    {
      titulo: "Familias y vínculos en transformación",
      descripcion:
        "Familias que buscan adaptarse a nuevos entornos culturales y emocionales, fortaleciendo la comunicación, el sentido de hogar y la cohesión en medio del cambio."
    },
    {
      titulo: "Personas en búsqueda de sentido",
      descripcion:
        "Acompaño procesos de introspección profunda, cuando surge la necesidad de comprender quién se es hoy, qué se ha perdido y qué se desea reconstruir."
    }
  ];

  return (
    <section id="a-quien-acompano" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-6xl">

        <div className="max-w-3xl mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-somos-cyan font-bold">
            Acompañamiento
          </span>
          <h2 className="text-5xl md:text-6xl font-handwriting text-somos-dark mt-6 mb-8">
            A quién acompaño
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed font-light">
            Mi trabajo está dirigido a personas que atraviesan procesos de cambio,
            pérdida y reconstrucción. No acompaño desde etiquetas, sino desde la
            historia, el contexto y la experiencia singular de cada vida.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {perfiles.map((perfil, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-500"
            >
              <h3 className="text-2xl font-bold text-somos-dark mb-4">
                {perfil.titulo}
              </h3>
              <p className="text-slate-500 leading-relaxed font-light">
                {perfil.descripcion}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AQuienAcompano;
