import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  Quote,
  MessageCircle,
  Calendar,
  ArrowRight,
  Clock
} from 'lucide-react';
import { TESTIMONIALS, BEFORE_AFTER_CASES, CLINIC_INFO } from '../data/mock';

const TestimonialsPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <p className="body-small uppercase tracking-widest mb-4 text-[var(--accent-gold)]">
              Testimonios
            </p>
            <h1 className="hero-medium mb-6">
              Experiencias de Nuestros Pacientes
            </h1>
            <p className="body-large">
              La confianza se construye con resultados. Conoce las historias de pacientes que transformaron su sonrisa y su confianza en Áurea Dental.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-[var(--bg-secondary)] py-10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-light text-[var(--text-primary)] mb-2">500+</p>
              <p className="body-regular">Pacientes satisfechos</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className="fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
                ))}
              </div>
              <p className="body-regular">Calificación promedio</p>
            </div>
            <div>
              <p className="text-4xl font-light text-[var(--text-primary)] mb-2">15+</p>
              <p className="body-regular">Años de experiencia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <h2 className="heading-1 mb-12">Lo Que Dicen Nuestros Pacientes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-[var(--bg-secondary)] p-8 flex flex-col"
              >
                <Quote size={32} strokeWidth={1} className="text-[var(--accent-gold)] mb-4" />
                
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
                  ))}
                </div>

                <p className="body-regular mb-6 flex-grow italic">
                  "{testimonial.quote}"
                </p>

                <div className="pt-4 border-t border-[var(--border-light)]">
                  <p className="font-medium text-[var(--text-primary)]">{testimonial.name}</p>
                  <p className="body-small">{testimonial.treatment}</p>
                </div>

                {testimonial.placeholder && (
                  <p className="body-small mt-4 text-[var(--text-light)]">
                    [Testimonio placeholder para demo]
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Cases */}
      <section className="bg-[var(--bg-secondary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <h2 className="heading-1 mb-4">Casos de Transformación</h2>
            <p className="body-large">
              Cada sonrisa cuenta una historia. Estos son algunos ejemplos de cómo nuestros tratamientos han cambiado la vida de nuestros pacientes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BEFORE_AFTER_CASES.map((caseItem) => (
              <div
                key={caseItem.id}
                className="bg-[var(--bg-primary)]"
              >
                {/* Placeholder for before/after images */}
                <div className="aspect-[4/3] bg-[var(--bg-subtle)] flex items-center justify-center">
                  <div className="text-center p-6">
                    <p className="body-small text-[var(--text-light)] mb-2">
                      [Espacio para fotografías]
                    </p>
                    <p className="body-small text-[var(--text-light)]">
                      Antes / Después
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="heading-3 mb-2">{caseItem.title}</h3>
                  <p className="body-regular mb-4">{caseItem.description}</p>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-light)]">
                    <div>
                      <p className="body-small text-[var(--text-light)]">Tratamiento</p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">{caseItem.treatment}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} className="text-[var(--text-light)]" />
                      <p className="body-small">{caseItem.duration}</p>
                    </div>
                  </div>

                  {caseItem.placeholder && (
                    <p className="body-small mt-4 text-[var(--text-light)]">
                      [Caso placeholder para demo]
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="body-regular mb-4 italic">
              "Cada caso es único. Los resultados pueden variar según las condiciones individuales de cada paciente."
            </p>
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Testimonios en Video</h2>
            <p className="body-large mb-8">
              Próximamente compartiremos videos de nuestros pacientes contando su experiencia en Áurea Dental.
            </p>
            <div className="aspect-video bg-[var(--bg-secondary)] flex items-center justify-center">
              <div className="text-center">
                <p className="body-regular text-[var(--text-secondary)] mb-2">
                  [Espacio reservado para testimonios en video]
                </p>
                <p className="body-small text-[var(--text-light)]">
                  Próximamente
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[var(--bg-secondary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Escribe Tu Propia Historia</h2>
            <p className="body-large mb-8">
              Únete a los cientos de pacientes que han transformado su sonrisa con nosotros. Tu primera consulta es el primer paso hacia la sonrisa que siempre quisiste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20vi%20los%20testimonios%20y%20me%20gustaría%20agendar%20una%20cita`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={18} />
                Agendar por WhatsApp
              </a>
              <Link to="/#agendar" className="btn-primary">
                <Calendar size={18} />
                Agendar en Línea
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;