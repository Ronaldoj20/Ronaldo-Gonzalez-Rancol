
import React, { useState } from 'react';

const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Terapia Intravenosa',
    date: '',
    message: ''
  });

  const [errors, setErrors] = useState<{ email?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación de email
    const newErrors: { email?: string } = {};
    if (!formData.email) {
      newErrors.email = 'El correo electrónico es obligatorio';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Por favor, ingresa un formato de correo válido';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Si no hay errores, procedemos
    setErrors({});
    console.log("Cita agendada:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Limpiar error al escribir
    if (name === 'email' && errors.email) {
      setErrors({ ...errors, email: undefined });
    }
  };

  if (isSubmitted) {
    return (
      <div className="p-12 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
          <i className="fas fa-check"></i>
        </div>
        <h3 className="text-2xl font-bold text-rr-purple mb-2">¡Solicitud Enviada!</h3>
        <p className="text-gray-600">Nos pondremos en contacto contigo a la brevedad para confirmar tu cita.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre Completo</label>
          <input 
            required
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text" 
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rr-gold focus:border-rr-gold outline-none transition"
            placeholder="Juan Pérez"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Correo Electrónico</label>
          <input 
            required
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email" 
            className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-rr-gold'} outline-none transition`}
            placeholder="ejemplo@correo.com"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono</label>
          <input 
            required
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="tel" 
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rr-gold focus:border-rr-gold outline-none transition"
            placeholder="(000) 000-0000"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Servicio de Interés</label>
          <select 
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rr-gold focus:border-rr-gold outline-none transition bg-white"
          >
            <option>Terapia Intravenosa</option>
            <option>Pérdida de Peso</option>
            <option>NAD+</option>
            <option>Terapia Hormonal</option>
            <option>Atención Primaria</option>
          </select>
        </div>
      </div>

      <div className="w-full">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha Preferida</label>
        <input 
          required
          name="date"
          value={formData.date}
          onChange={handleChange}
          type="date" 
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rr-gold focus:border-rr-gold outline-none transition"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Mensaje Adicional</label>
        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rr-gold focus:border-rr-gold outline-none transition"
          placeholder="Cuéntanos un poco sobre tus objetivos de salud..."
        ></textarea>
      </div>

      <button 
        type="submit" 
        className="w-full bg-rr-purple text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-rr-purple/30 hover:scale-[1.01] transition-all"
      >
        Solicitar Mi Cita Ahora
      </button>
    </form>
  );
};

export default AppointmentForm;
