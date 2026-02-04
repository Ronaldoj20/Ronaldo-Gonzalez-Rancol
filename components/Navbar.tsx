
import React, { useState } from 'react';

interface NavbarProps {
  onScroll: (id: string) => void;
  onBook: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onScroll, onBook }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tighter text-rr-purple">R&R Wellness</span>
              <span className="text-xs uppercase tracking-widest text-rr-gold font-semibold">& Health</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => onScroll('inicio')} className="text-gray-700 hover:text-rr-purple font-medium transition">Inicio</button>
            <button onClick={() => onScroll('sobre-mi')} className="text-gray-700 hover:text-rr-purple font-medium transition">Sobre Mi</button>
            <button onClick={() => onScroll('servicios')} className="text-gray-700 hover:text-rr-purple font-medium transition">Servicios</button>
            <button 
              onClick={() => onScroll('citas')}
              className="bg-rr-purple text-white px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition shadow-md"
            >
              Reservar Ahora
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-rr-purple">
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t py-4 px-4 space-y-4 shadow-lg absolute w-full">
          <button onClick={() => { onScroll('inicio'); setIsOpen(false); }} className="block w-full text-left py-2 font-medium">Inicio</button>
          <button onClick={() => { onScroll('sobre-mi'); setIsOpen(false); }} className="block w-full text-left py-2 font-medium">Sobre Mi</button>
          <button onClick={() => { onScroll('servicios'); setIsOpen(false); }} className="block w-full text-left py-2 font-medium">Servicios</button>
          <button onClick={() => { onScroll('citas'); setIsOpen(false); }} className="w-full bg-rr-purple text-white py-3 rounded-xl font-bold">Reservar Cita</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
