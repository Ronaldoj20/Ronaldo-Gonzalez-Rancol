
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre-mi" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 order-2 lg:order-1">
             <div className="relative">
                <div className="absolute top-10 -left-10 w-64 h-64 bg-rr-gold/5 rounded-full blur-3xl"></div>
                <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl border-2 border-gray-50">
                    <img 
                      src="./katia.jpg" 
                      className="w-full h-full object-cover object-top"
                      alt="Katia Rancol Borrero" 
                    />
                </div>
             </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="text-rr-gold font-bold text-sm tracking-widest uppercase mb-4 block">Experiencia y Compromiso</span>
            <h2 className="text-4xl md:text-5xl font-bold text-rr-purple mb-8">Especialista en medicina <br />de bienestar integral.</h2>
            
            <div className="space-y-6 text-gray-500 text-lg leading-relaxed font-light">
              <p>
                Soy <span className="text-rr-purple font-semibold">Katia Rancol Borrero</span>, una profesional apasionada por transformar la salud convencional en un viaje de optimización personal. Mi objetivo es que cada paciente alcance su máximo potencial físico y mental.
              </p>
              <p>
                A través de <span className="text-rr-purple font-medium">R&R Wellness & Health</span>, implementamos protocolos avanzados de terapia IV, balance hormonal y manejo de peso clínico, asegurando que cada tratamiento esté respaldado por la ciencia y adaptado a tu estilo de vida.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-bold text-rr-purple mb-1">10+</p>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Años de Experiencia</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-rr-purple mb-1">Board</p>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Certified FNP-C</p>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-100">
               <button 
                onClick={() => document.getElementById('citas')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-rr-purple font-bold flex items-center space-x-3 group"
               >
                 <span className="border-b-2 border-rr-gold pb-1 group-hover:border-rr-purple transition-all">Conoce más sobre nuestros procesos</span>
                 <i className="fas fa-arrow-right text-rr-gold group-hover:translate-x-2 transition-transform"></i>
               </button>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
