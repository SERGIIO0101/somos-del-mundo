import React from 'react';

const Expertise = () => {
  const areas = [
    {
      titulo: "Psicología Clínica",
      descripcion:
        "Experiencia en acompañamiento terapéutico a personas que atraviesan procesos de cambio profundo, crisis vitales y reconstrucción emocional, con especial énfasis en mujeres y migrantes."
    },
    {
      titulo: "Peritaje Grafológico",
      descripcion:
        "Formación y práctica en análisis de la escritura como herramienta proyectiva y pericial. La grafología se integra al proceso clínico y evaluativo para una lectura más completa de la personalidad."
    },
    {
      titulo: "Movilidad Humana",
      descripcion:
        "Trabajo especializado en duelo migratorio, identidad cultural y adaptación psicosocial. Acompañamiento a familias y personas que construyen pertenencia en contextos multiculturales."
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">

        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] uppercase tracking-[0.5em] text-somos-cyan font-bold">
            Expertise
          </span>
          <h2 className="text-5xl md:text-6xl font-handwriting text-somos-dark mt-6">
            Ámbitos de experiencia
          </h2>
          <p className="mt-6 text-slate-600 font-light leading-relaxed text-lg">
            Mi trayectoria profesional se ha construido en la intersección entre
            la clínica, la migración y el análisis profundo de la identidad.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {areas.map((area, index) => (
            <div
              key={index}
              className="p-10 border border-slate-100 rounded-3xl hover:shadow-xl transition-all duration-500 bg-slate-50/30"
            >
              <h3 className="text-2xl font-bold text-somos-dark mb-6">
                {area.titulo}
              </h3>
              <p className="text-slate-500 leading-relaxed font-light">
                {area.descripcion}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Expertise;
