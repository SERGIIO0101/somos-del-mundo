import React from 'react';

const Metodologia = () => {
  const pilares = [
    {
      titulo: "Duelo Migratorio",
      descripcion:
        "Migrar implica pérdidas visibles e invisibles. Acompaño procesos de duelo vinculados al país de origen, la familia, la lengua y la identidad, facilitando una integración emocional saludable en nuevos contextos culturales."
    },
    {
      titulo: "Lectura de la Escritura",
      descripcion:
        "La grafología se integra como herramienta proyectiva para acceder a dimensiones profundas de la personalidad. La escritura revela procesos emocionales que muchas veces no logran expresarse con palabras."
    },
    {
      titulo: "Identidad en Movimiento",
      descripcion:
        "Trabajo con personas y familias que construyen pertenencia más allá de un solo territorio. El objetivo es fortalecer una identidad flexible, coherente y segura, incluso cuando el hogar cambia."
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute -right-32 top-1/3 w-72 h-72 bg-somos-cyan/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-somos-cyan"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-somos-cyan font-bold">
              Metodología
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-handwriting text-somos-dark mb-8">
            Acompañar desde la experiencia
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed font-light">
            Mi enfoque combina la psicología clínica con herramientas proyectivas
            y una comprensión profunda de la migración como experiencia vital.
            No trabajo desde fórmulas rígidas, sino desde la escucha, el contexto
            y la historia única de cada persona.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {pilares.map((pilar, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col"
            >
              <h3 className="text-2xl font-bold text-somos-dark mb-6">
                {pilar.titulo}
              </h3>

              <p className="text-slate-500 leading-relaxed font-light flex-grow">
                {pilar.descripcion}
              </p>

              <div className="mt-10 pt-6 border-t border-slate-100">
                <span className="text-[10px] uppercase tracking-widest font-bold text-somos-cyan">
                  Enfoque terapéutico
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metodologia;
