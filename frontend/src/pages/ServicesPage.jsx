import React from 'react';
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
  Calendar
} from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '../data/mock';

const iconMap = {
  Stethoscope,
  Smile,
  Sparkles,
  AlertCircle,
  Baby,
  CircleDot
};

const ServicesPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <p className="body-small uppercase tracking-widest mb-4 text-[var(--accent-gold)]">
              Nuestros Servicios
            </p>
            <h1 className="hero-medium mb-6">
              Servicios y Tratamientos
            </h1>
            <p className="body-large">
              En Áurea Dental ofrecemos una gama completa de servicios odontológicos, desde prevención y limpieza hasta tratamientos estéticos avanzados. Cada procedimiento es realizado por especialistas certificados utilizando tecnología de última generación.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-[var(--bg-secondary)] py-16 lg:py-20">
        <div className="container">
          <div className="space-y-16">
            {SERVICES.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Stethoscope;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}>
                    <div className={isEven ? '' : 'lg:order-2'}>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-[var(--accent-gold-light)] flex items-center justify-center">
                          <IconComponent size={24} strokeWidth={1.5} className="text-[var(--text-primary)]" />
                        </div>
                        <h2 className="heading-1">{service.title}</h2>
                      </div>
                      
                      <p className="body-large mb-6">
                        {service.fullDescription}
                      </p>

                      <div className="mb-6">
                        <h3 className="heading-3 mb-3">Beneficios</h3>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <Check size={18} className="text-[var(--accent-gold)] flex-shrink-0 mt-0.5" />
                              <span className="body-regular">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-[var(--bg-primary)] p-5 mb-6">
                        <p className="body-small uppercase tracking-wider text-[var(--text-light)] mb-2">
                          Recomendado para
                        </p>
                        <p className="body-regular text-[var(--text-primary)]">
                          {service.recommendedFor}
                        </p>
                      </div>

                      <a
                        href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(service.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex"
                      >
                        <MessageCircle size={18} />
                        Agendar valoración
                      </a>
                    </div>

                    <div className={`bg-[var(--bg-subtle)] aspect-[4/3] flex items-center justify-center ${isEven ? '' : 'lg:order-1'}`}>
                      <IconComponent size={80} strokeWidth={0.5} className="text-[var(--border-medium)]" />
                    </div>
                  </div>

                  {index < SERVICES.length - 1 && (
                    <div className="border-b border-[var(--border-light)] mt-16" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Payment Options Section */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Planes y Opciones de Pago</h2>
            <p className="body-large mb-8">
              Sabemos que cada paciente tiene necesidades y presupuestos diferentes. Por eso ofrecemos planes de tratamiento personalizados con diversas facilidades de pago. Durante tu valoración inicial, te presentaremos todas las opciones disponibles sin compromiso.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-[var(--bg-secondary)] p-6">
                <h3 className="heading-3 mb-2">Pago de Contado</h3>
                <p className="body-small">Beneficios especiales para pagos al momento del tratamiento.</p>
              </div>
              <div className="bg-[var(--bg-secondary)] p-6">
                <h3 className="heading-3 mb-2">Mensualidades</h3>
                <p className="body-small">Planes a meses sin intereses con tarjetas participantes.</p>
              </div>
              <div className="bg-[var(--bg-secondary)] p-6">
                <h3 className="heading-3 mb-2">Plan Personalizado</h3>
                <p className="body-small">Cotizamos tu tratamiento completo y lo dividimos en etapas.</p>
              </div>
            </div>
            <p className="body-regular italic mb-8">
              "No necesitas decidir ahora. Agenda una valoración y te explicamos todas las opciones disponibles para tu caso."
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20gustaría%20conocer%20las%20opciones%20de%20pago`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={18} />
                Consultar por WhatsApp
              </a>
              <Link to="/#agendar" className="btn-primary">
                <Calendar size={18} />
                Agendar Valoración
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;