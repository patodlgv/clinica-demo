import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  Quote,
  MessageCircle,
  Calendar,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { TESTIMONIALS, BEFORE_AFTER_CASES, CLINIC_INFO } from '../data/mock';

const TestimonialsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'estetica', label: 'Estética' },
    { id: 'ortodoncia', label: 'Ortodoncia' },
    { id: 'implantes', label: 'Implantes' },
    { id: 'infantil', label: 'Infantil' }
  ];

  const treatmentMap = {
    'Diseño de Sonrisa': 'estetica',
    'Blanqueamiento': 'estetica',
    'Alineadores Invisibles': 'ortodoncia',
    'Ortodoncia': 'ortodoncia',
    'Implante Dental': 'implantes',
    'Odontología Infantil': 'infantil',
    'Urgencia Dental': 'urgencias'
  };

  const filteredTestimonials = activeFilter === 'all' 
    ? TESTIMONIALS 
    : TESTIMONIALS.filter(t => treatmentMap[t.treatment] === activeFilter);

  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-caption text-[var(--color-accent)] mb-4">
              Testimonios
            </p>
            <h1 className="text-h1 mb-6">
              Historias reales de sonrisas transformadas
            </h1>
            <p className="text-body-lg">
              La confianza de nuestros pacientes es nuestro mayor logro. Conoce sus experiencias y resultados.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="section-sm bg-[var(--bg-secondary)]">
        <div className="container">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  ))}
                </div>
              </div>
              <p className="text-3xl font-bold text-[var(--text-primary)]">{CLINIC_INFO.googleRating}/5</p>
              <p className="text-sm text-[var(--text-muted)]">Calificación en Google</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--text-primary)] mb-2">{CLINIC_INFO.totalReviews}+</p>
              <p className="text-sm text-[var(--text-muted)]">Reseñas verificadas</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--text-primary)] mb-2">{CLINIC_INFO.yearsExperience}+</p>
              <p className="text-sm text-[var(--text-muted)]">Años de experiencia</p>
            </div>
          </div>
          <p className="text-xs text-center text-[var(--text-muted)] mt-4">
            Basado en reseñas públicas de Google Maps
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <h2 className="text-h2">Lo que dicen nuestros pacientes</h2>
            
            {/* Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={16} className="text-[var(--text-muted)]" />
              {filters.map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === filter.id
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="card p-6"
              >
                <Quote size={28} strokeWidth={1.5} className="text-[var(--color-accent)] mb-4" />
                
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  ))}
                </div>

                <p className="text-body mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[var(--border-light)]">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[var(--text-primary)]">{testimonial.name}</p>
                      {testimonial.verified && (
                        <CheckCircle2 size={14} className="text-green-500" />
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">{testimonial.treatment}</p>
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">{testimonial.date}</span>
                </div>
              </div>
            ))}
          </div>

          {filteredTestimonials.length === 0 && (
            <div className="text-center py-12">
              <p className="text-body text-[var(--text-muted)]">
                No hay testimonios para este filtro. Prueba con otra categoría.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Before & After Cases */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="container">
          <div className="max-w-3xl mb-10">
            <h2 className="text-h2 mb-4">Casos de transformación</h2>
            <p className="text-body-lg">
              Resultados reales de tratamientos realizados en nuestra clínica. Cada sonrisa cuenta una historia de confianza y transformación.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BEFORE_AFTER_CASES.map((caseItem) => (
              <div
                key={caseItem.id}
                className="card overflow-hidden"
              >
                {/* Before/After Images */}
                <div className="relative">
                  <div className="grid grid-cols-2">
                    <div className="aspect-square relative">
                      <img 
                        src={caseItem.beforeImage} 
                        alt={`Antes - ${caseItem.title}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                        Antes
                      </span>
                    </div>
                    <div className="aspect-square relative">
                      <img 
                        src={caseItem.afterImage} 
                        alt={`Después - ${caseItem.title}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2 right-2 px-2 py-1 bg-[var(--color-accent)] text-white text-xs rounded">
                        Después
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-[var(--text-primary)] mb-2">{caseItem.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] mb-4">{caseItem.description}</p>
                  
                  <div className="flex items-center justify-between text-sm pt-4 border-t border-[var(--border-light)]">
                    <span className="text-[var(--text-muted)]">{caseItem.treatment}</span>
                    <span className="text-[var(--text-muted)]">{caseItem.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-[var(--text-muted)] mt-8 italic">
            Los resultados pueden variar según las condiciones individuales de cada paciente.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-[var(--color-accent-bg)]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-h2 mb-4">Escribe tu propia historia</h2>
            <p className="text-body-lg mb-8">
              Únete a los cientos de pacientes que han transformado su sonrisa. Tu primera consulta es el primer paso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hola, vi los testimonios y me gustaría agendar una cita.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={20} />
                Agendar por WhatsApp
              </a>
              <Link to="/#agendar" className="btn btn-primary btn-lg">
                <Calendar size={20} />
                Ver disponibilidad
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
