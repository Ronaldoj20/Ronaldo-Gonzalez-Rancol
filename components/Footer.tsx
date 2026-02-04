
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-rr-purple text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 lg:col-span-2">
            <div className="flex flex-col mb-6">
              <span className="text-3xl font-bold tracking-tighter">R&R Wellness</span>
              <span className="text-sm uppercase tracking-widest text-rr-gold font-semibold">& Health</span>
            </div>
            <p className="text-gray-300 text-lg mb-8 max-w-md">
              "Revive tu Energía... Renueva tu Bienestar". Liderado por Katia Rancol Borrero, ofrecemos servicios médicos de vanguardia para optimizar tu salud.
            </p>
            <div className="flex space-x-6">
              <a href="https://instagram.com/rrwellnesshealth" target="_blank" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-rr-gold transition text-xl">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-rr-gold transition text-xl">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-rr-gold transition text-xl">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-rr-gold">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <i className="fas fa-phone text-rr-gold"></i>
                <span>656-204-4129</span>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fas fa-envelope text-rr-gold"></i>
                <span className="break-all">rancolwellness@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="fas fa-map-marker-alt text-rr-gold mt-1"></i>
                <span>Contáctanos para detalles de ubicación y servicios móviles.</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-rr-gold">Horarios</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex justify-between">
                <span>Lun - Vie:</span>
                <span>9:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sáb:</span>
                <span>10:00 - 14:00</span>
              </li>
              <li className="flex justify-between">
                <span>Dom:</span>
                <span>Cerrado</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} R&R Wellness & Health. Todos los derechos reservados.</p>
          <p className="mt-2">Desarrollado con excelencia médica.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
