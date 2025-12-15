import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, 
  Smile, 
  Sparkles, 
  AlertCircle, 
  Baby, 
  CircleDot,
  ArrowRight,
  Check,
  MessageCircle,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
  CreditCard,
  FileText,
  Shield
} from 'lucide-react';
import { SERVICES, CLINIC_INFO, FIRST_VISIT_STEPS } from '../data/mock';

const iconMap = {
  Stethoscope,
  Smile,
  Sparkles,
  AlertCircle,
  Baby,
  CircleDot
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-[var(--border-light)]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex items-center justify-between text-left"
      >
        <span className="text-sm font-medium text-[var(--text-primary)] pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp size={18} className="text-[var(--text-muted)] flex-shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-[var(--text-muted)] flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="pb-4">
          <p className="text-sm text-[var(--text-secondary)]">{answer}</p>
        </div>
      )}
    </div>
  );
};

const ServicesPage = () => {
  const whatsappBase = `https://wa.me/${CLINIC_INFO.whatsapp}?text=`;

  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-caption text-[var(--color-accent)] mb-4">
              Nuestros Servicios
            </p>
            <h1 className="text-h1 mb-6">
              Tratamientos para cada necesidad
            </h1>
            <p className="text-body-lg">
              Desde prevención hasta estética avanzada. Cada procedimiento es realizado por especialistas certificados con tecnología de punta.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid Overview */}
      <section className="section-sm bg-[var(--bg-secondary)]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map((service) => {
              const IconComponent = iconMap[service.icon] || Stethoscope;
              return (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="card p-4 text-center hover:border-[var(--color-accent)] transition-colors group"
                >
                  <div className="w-12 h-12 mx-auto mb-3 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center group-hover:bg-[var(--color-accent)] transition-colors">
                    <IconComponent size={22} className="text-[var(--color-accent)] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {service.shortTitle}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* First Visit Steps */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-h3 mb-3">Cómo funciona tu primera visita</h2>
            <p className="text-body">
              Un proceso simple, claro y sin presión.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FIRST_VISIT_STEPS.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-[var(--color-primary)] text-white rounded-full flex items-center justify-center text-lg font-bold">
                  {step.step}
                </div>
                <h3 className="font-semibold text-[var(--text-primary)] mb-1">{step.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="bg-[var(--bg-secondary)]">
        <div className="container">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Stethoscope;
            const isEven = index % 2 === 0;
            const whatsappMessage = encodeURIComponent(
              `Hola, me interesa el servicio de ${service.title}. Mi nombre es ___, mi disponibilidad es ___.`
            );
            
            return (
              <div
                key={service.id}
                id={service.id}
                className="section scroll-mt-24 border-b border-[var(--border-light)] last:border-b-0"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start ${
                  isEven ? '' : 'lg:[direction:rtl]'
                }`}>
                  {/* Image */}
                  <div className={`${isEven ? '' : 'lg:[direction:ltr]'}`}>
                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${isEven ? '' : 'lg:[direction:ltr]'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center">
                        <IconComponent size={24} className="text-[var(--color-accent)]" />
                      </div>
                      <h2 className="text-h3">{service.title}</h2>
                    </div>
                    
                    <p className="text-body-lg mb-6">{service.fullDescription}</p>

                    {/* Quick Info Cards */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="bg-white rounded-lg p-3 text-center">
                        <Clock size={18} className="mx-auto mb-1 text-[var(--color-accent)]" />
                        <p className="text-xs text-[var(--text-muted)]">Duración</p>
                        <p className="text-sm font-medium">{service.duration}</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 text-center">
                        <Calendar size={18} className="mx-auto mb-1 text-[var(--color-accent)]" />
                        <p className="text-xs text-[var(--text-muted)]">Visitas</p>
                        <p className="text-sm font-medium">{service.sessions}</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 text-center">
                        <Shield size={18} className="mx-auto mb-1 text-[var(--color-accent)]" />
                        <p className="text-xs text-[var(--text-muted)]">Molestia</p>
                        <p className="text-sm font-medium">{service.painLevel}</p>
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Beneficios</h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check size={16} className="text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-[var(--text-secondary)]">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommended For */}
                    <div className="bg-white rounded-lg p-4 mb-6">
                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">
                        Ideal para
                      </p>
                      <p className="text-sm text-[var(--text-primary)]">{service.recommendedFor}</p>
                    </div>

                    {/* FAQs */}
                    {service.faqs && service.faqs.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">Preguntas frecuentes</h3>
                        <div className="bg-white rounded-lg px-4">
                          {service.faqs.map((faq, i) => (
                            <FAQItem key={i} question={faq.q} answer={faq.a} />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={`${whatsappBase}${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <MessageCircle size={18} />
                        Agendar valoración
                      </a>
                      <a
                        href={`tel:${CLINIC_INFO.phone}`}
                        className="btn btn-secondary"
                      >
                        Llamar ahora
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payment Options */}
      <section id="planes" className="section bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-h2 mb-4">Opciones de pago</h2>
            <p className="text-body-lg">
              Queremos que el costo no sea un obstáculo. Te ofrecemos diferentes formas de pago para tu comodidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="card p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center">
                <CreditCard size={24} className="text-[var(--color-accent)]" />
              </div>
              <h3 className="text-h4 mb-2">Tarjetas</h3>
              <p className="text-body-sm">
                Aceptamos todas las tarjetas. Meses sin intereses disponibles con tarjetas participantes.
              </p>
            </div>

            <div className="card p-6 text-center border-[var(--color-accent)]">
              <div className="w-14 h-14 mx-auto mb-4 bg-[var(--color-accent)] rounded-xl flex items-center justify-center">
                <FileText size={24} className="text-white" />
              </div>
              <h3 className="text-h4 mb-2">Plan por Etapas</h3>
              <p className="text-body-sm">
                Dividimos tu tratamiento en fases. Pagas conforme avanzamos, sin comprometer calidad.
              </p>
            </div>

            <div className="card p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center">
                <Shield size={24} className="text-[var(--color-accent)]" />
              </div>
              <h3 className="text-h4 mb-2">Cotización Clara</h3>
              <p className="text-body-sm">
                Antes de iniciar cualquier tratamiento, recibes un presupuesto detallado por escrito.
              </p>
            </div>
          </div>

          <div className="bg-[var(--bg-secondary)] rounded-xl p-8 text-center">
            <p className="text-body mb-6">
              <strong>No necesitas decidir ahora.</strong> Agenda una valoración y te explicamos todas las opciones disponibles para tu caso, sin compromiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hola, me gustaría conocer las opciones de pago para mi tratamiento.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                Consultar por WhatsApp
              </a>
              <Link to="/#agendar" className="btn btn-secondary">
                <Calendar size={18} />
                Agendar valoración
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="section-sm bg-red-50 border-y border-red-100">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-h4 text-red-900">¿Tienes una urgencia dental?</h3>
                <p className="text-sm text-red-700">
                  Dolor intenso, diente roto, absceso... Atendemos urgencias el mismo día.
                </p>
              </div>
            </div>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="btn bg-red-600 text-white hover:bg-red-700 flex-shrink-0"
            >
              Llamar ahora: {CLINIC_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
