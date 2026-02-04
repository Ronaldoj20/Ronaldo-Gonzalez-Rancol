
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import AppointmentForm from './components/AppointmentForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onScroll={scrollToSection} onBook={() => setIsBookingOpen(true)} />
      
      <main className="flex-grow">
        <Hero onBook={() => setIsBookingOpen(true)} />
        <About />
        <Services />
        
        {/* Contact/Booking Section */}
        <section id="citas" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
            <h2 className="text-4xl font-bold text-rr-purple mb-4">Agenda tu Cita</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Da el primer paso hacia una versión más saludable de ti mismo. Selecciona el servicio que necesitas.
            </p>
          </div>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-50 rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <AppointmentForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
