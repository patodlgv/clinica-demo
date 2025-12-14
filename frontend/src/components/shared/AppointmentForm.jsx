import React, { useState } from 'react';
import { Send, Check, Loader2 } from 'lucide-react';
import { CONSULTATION_REASONS, TIME_PREFERENCES } from '../../data/mock';
import { toast } from 'sonner';

const AppointmentForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    reason: '',
    timePreference: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call - will be replaced with real backend
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (onSubmit) {
        await onSubmit(formData);
      }
      
      setIsSubmitted(true);
      toast.success('¡Solicitud enviada con éxito!', {
        description: 'Nos pondremos en contacto contigo pronto.'
      });
      
      // Reset form after delay
      setTimeout(() => {
        setFormData({
          name: '',
          phone: '',
          email: '',
          reason: '',
          timePreference: '',
          message: ''
        });
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      toast.error('Error al enviar', {
        description: 'Por favor intenta nuevamente.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-[var(--bg-secondary)] p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
          <Check size={32} className="text-green-600" />
        </div>
        <h3 className="heading-2 mb-2">¡Solicitud Recibida!</h3>
        <p className="body-regular">
          Gracias por contactarnos. Un miembro de nuestro equipo se comunicará contigo en breve para confirmar tu cita.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
          Nombre completo *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-medium)] text-[var(--text-primary)] placeholder:text-[var(--text-light)] focus:border-[var(--text-primary)] transition-colors"
          placeholder="Tu nombre"
        />
      </div>

      {/* Phone & Email row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
            Teléfono *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-medium)] text-[var(--text-primary)] placeholder:text-[var(--text-light)] focus:border-[var(--text-primary)] transition-colors"
            placeholder="81 1234 5678"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-medium)] text-[var(--text-primary)] placeholder:text-[var(--text-light)] focus:border-[var(--text-primary)] transition-colors"
            placeholder="tu@email.com"
          />
        </div>
      </div>

      {/* Reason */}
      <div>
        <label htmlFor="reason" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
          Motivo de consulta *
        </label>
        <select
          id="reason"
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-medium)] text-[var(--text-primary)] focus:border-[var(--text-primary)] transition-colors appearance-none cursor-pointer"
        >
          <option value="">Selecciona una opción</option>
          {CONSULTATION_REASONS.map((reason) => (
            <option key={reason} value={reason}>
              {reason}
            </option>
          ))}
        </select>
      </div>

      {/* Time Preference */}
      <div>
        <label htmlFor="timePreference" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
          Preferencia de horario *
        </label>
        <select
          id="timePreference"
          name="timePreference"
          value={formData.timePreference}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-medium)] text-[var(--text-primary)] focus:border-[var(--text-primary)] transition-colors appearance-none cursor-pointer"
        >
          <option value="">Selecciona una opción</option>
          {TIME_PREFERENCES.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </div>

      {/* Additional Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
          Mensaje adicional (opcional)
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-medium)] text-[var(--text-primary)] placeholder:text-[var(--text-light)] focus:border-[var(--text-primary)] transition-colors resize-none"
          placeholder="¿Hay algo más que debamos saber?"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send size={18} />
            Solicitar Cita
          </>
        )}
      </button>

      <p className="body-small text-center">
        Al enviar este formulario, aceptas que nos comuniquemos contigo para confirmar tu cita.
      </p>
    </form>
  );
};

export default AppointmentForm;