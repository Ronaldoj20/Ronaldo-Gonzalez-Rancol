
import React from 'react';

const services = [
  {
    title: "IV Therapy",
    description: "Hidratación profunda y entrega de micronutrientes esenciales de manera inmediata.",
    icon: "fa-vial",
  },
  {
    title: "Weight Loss",
    description: "Manejo médico con Semaglutide y Tirzepatide para resultados sostenibles.",
    icon: "fa-weight",
  },
  {
    title: "NAD+ Therapy",
    description: "Regeneración celular, claridad mental y apoyo antienvejecimiento avanzado.",
    icon: "fa-dna",
  },
  {
    title: "Primary Care",
    description: "Atención médica integral centrada en la prevención y el bienestar crónico.",
    icon: "fa-user-nurse",
  },
  {
    title: "Hormone Optimization",
    description: "Recupera tu vitalidad y equilibrio mediante terapia hormonal bioidéntica.",
    icon: "fa-heartbeat",
  },
  {
    title: "Vitamin Shots",
    description: "B12, Lipo-C y otros suplementos intramusculares para un boost de energía.",
    icon: "fa-syringe",
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-rr-purple mb-6">Servicios Especializados</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
            Diseñamos cada protocolo basándonos en tu bioquímica única para garantizar resultados óptimos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div 
              key={i} 
              className="group p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-rr-purple/5 flex items-center justify-center text-rr-purple text-2xl mb-8 group-hover:bg-rr-purple group-hover:text-white transition-all duration-500">
                <i className={`fas ${s.icon}`}></i>
              </div>
              <h3 className="text-2xl font-bold text-rr-purple mb-4">{s.title}</h3>
              <p className="text-gray-500 leading-relaxed font-light">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
