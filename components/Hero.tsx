
import React from 'react';

interface HeroProps {
  onBook: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBook }) => {
  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Acentos de diseño minimalista */}
      <div className="absolute top-0 right-0 w-1/3 h-screen bg-gray-50 -z-10 rounded-l-[100px] hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rr-gold/10 text-rr-gold text-xs font-bold tracking-widest uppercase mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rr-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rr-gold"></span>
              </span>
              <span>Cuidado Médico de Excelencia</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-rr-purple leading-tight mb-8">
              Tu salud merece un <br />
              <span className="text-rr-gold font-serif italic">enfoque experto.</span>
            </h1>
            
            <p className="text-xl text-gray-500 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              Revive tu energía y optimiza tu bienestar con tratamientos personalizados dirigidos por la <span className="font-semibold text-rr-purple">NP Katia Rancol Borrero</span>. Medicina moderna con calidez humana.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => document.getElementById('citas')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-12 py-5 bg-rr-purple text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                Agendar Mi Cita
              </button>
              <button 
                onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-12 py-5 border border-rr-purple/20 text-rr-purple rounded-2xl font-bold text-lg hover:bg-rr-purple/5 transition-all duration-300"
              >
                Nuestros Servicios
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Marco de diseño para la foto de Katia */}
            <div className="relative z-10 w-full max-w-md mx-auto aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(59,43,82,0.2)] bg-gray-100 border-4 border-white">
              <img 
                src="./katia.jpg" 
                alt="NP Katia Rancol Borrero" 
                className="w-full h-full object-cover object-top"
                loading="eager"
              />
            </div>
            
            {/* Badge de confianza */}
            <div className="absolute -bottom-6 left-1/2 lg:-left-10 -translate-x-1/2 lg:translate-x-0 z-20 bg-white p-6 rounded-3xl shadow-xl border border-gray-50 flex items-center space-x-4 min-w-[280px]">
              <div className="w-12 h-12 rounded-full bg-rr-gold flex items-center justify-center text-white text-xl">
                <i className="fas fa-stethoscope"></i>
              </div>
              <div>
                <p className="text-rr-purple font-bold">Katia Rancol Borrero</p>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">APRN, MSN, FNP-C</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
