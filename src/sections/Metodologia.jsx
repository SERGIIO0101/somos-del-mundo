import React from 'react';

const Metodologia = () => {
  const pilares = [
    {
      titulo: "Duelo Migratorio",
      descripcion:
        "Migrar implica pérdidas visibles e invisibles. Acompaño procesos de duelo vinculados al país de origen, la familia, la lengua y la identidad, facilitando una integración emocional saludable."
    },
    {
      titulo: "Lectura de la Escritura",
      descripcion:
        "La grafología se integra como herramienta proyectiva para acceder a dimensiones profundas de la personalidad. La escritura revela procesos que muchas veces no logran expresarse con palabras."
    },
    {
      titulo: "Identidad en Movimiento",
      descripcion:
        "Trabajo con personas y familias que construyen pertenencia más allá de un solo territorio. El objetivo es fortalecer una identidad flexible, coherente y segura, incluso cuando el hogar cambia."
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      {/* Decoración sutil de fondo */}
      <div className="absolute -right-32 top-1/3 w-96 h-96 bg-somos-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-somos-cyan"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-somos-cyan font-bold">
              Metodología
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-handwriting text-somos-dark mb-8">
            Acompañar desde la experiencia
          </h2>

          <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-light text-pretty">
            Mi enfoque combina la psicología clínica con herramientas proyectivas 
            y una comprensión profunda de la migración como experiencia vital.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pilares.map((pilar, index) => (
            <div
              key={index}
              className="group bg-white p-10 rounded-[2rem] border border-stone-100 shadow-sm hover:shadow-2xl hover:shadow-somos-cyan/5 transition-all duration-700 flex flex-col"
            >
              {/* Rectificación: Título con fuente de marca */}
              <h3 className="text-4xl font-handwriting text-somos-dark mb-6 group-hover:text-somos-cyan transition-colors duration-500">
                {pilar.titulo}
              </h3>

              <p className="text-slate-500 leading-relaxed font-light text-sm flex-grow">
                {pilar.descripcion}
              </p>

              <div className="mt-10 pt-6 border-t border-stone-50">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-somos-cyan/40"></div>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-somos-cyan">
                    Enfoque terapéutico
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metodologia;