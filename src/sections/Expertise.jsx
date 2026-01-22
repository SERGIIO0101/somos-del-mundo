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
        "Formación y práctica en análisis de la escritura como herramienta proyectiva y pericial. La grafología se integra al proceso para una lectura más completa de la personalidad."
    },
    {
      titulo: "Movilidad Humana",
      descripcion:
        "Trabajo especializado en duelo migratorio, identidad cultural y adaptación psicosocial. Acompañamiento a familias y personas que construyen pertenencia en contextos multiculturales."
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-6xl">

        {/* ENCABEZADO CENTRADO */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex flex-col items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.5em] text-somos-cyan font-bold">
              Expertise
            </span>
            <div className="h-px w-12 bg-somos-cyan/20"></div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-handwriting text-somos-dark mt-6">
            Ámbitos de experiencia
          </h2>
          <p className="mt-8 text-slate-500 font-light leading-relaxed text-lg">
            Mi trayectoria profesional se ha construido en la intersección entre
            la clínica, la migración y el análisis profundo de la identidad.
          </p>
        </div>

        {/* GRID DE ÁREAS */}
        <div className="grid md:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <div
              key={index}
              className="group p-12 border border-stone-100 rounded-[1rem] hover:border-somos-cyan/20 hover:shadow-2xl hover:shadow-somos-cyan/5 transition-all duration-700 bg-white relative overflow-hidden"
            >
              {/* Detalle decorativo interno */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-somos-cyan/[0.02] rounded-bl-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
              
              <h3 className="text-xl font-bold text-somos-dark mb-6 tracking-tight">
                {area.titulo}
              </h3>
              
              <p className="text-slate-500 leading-relaxed font-light text-sm relative z-10">
                {area.descripcion}
              </p>

              <div className="mt-10 flex items-center gap-3">
                <span className="w-6 h-px bg-somos-cyan/30"></span>
                <span className="text-[8px] uppercase tracking-widest font-bold text-slate-400 group-hover:text-somos-cyan transition-colors">
                  Especialidad
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Expertise;