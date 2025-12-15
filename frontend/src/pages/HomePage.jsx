import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Calendar, 
  Clock, 
  Shield, 
  Heart, 
  Zap,
  MapPin,
  Phone,
  Star,
  ChevronRight,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Users
} from 'lucide-react';
import { CLINIC_INFO, SERVICES, TESTIMONIALS, IMAGES, FIRST_VISIT_STEPS, TRUST_BADGES } from '../data/mock';
import AppointmentForm from '../components/shared/AppointmentForm';

const HomePage = () => {
  const featuredServices = SERVICES.slice(0, 4);
  const featuredTestimonials = TESTIMONIALS.slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hola, quiero agendar una valoración en Áurea Dental. Mi nombre es ___, busco ___, mi disponibilidad es ___.`
  );

  const quickCards = [
    {
      icon: AlertCircle,
      title: "Urgencias Hoy",
      description: "Atención el mismo día para dolor o emergencias",
      link: "/servicios#urgencias",
      highlight: true
    },
    {
      icon: Sparkles,
      title: "Estética Dental",
      description: "Blanqueamiento, carillas, diseño de sonrisa",
      link: "/servicios#estetica"
    },
    {
      icon: Shield,
      title: "Planes de Pago",
      description: "Meses sin intereses y opciones flexibles",
      link: "/servicios#planes"
    },
    {
      icon: MapPin,
      title: "San Pedro, N.L.",
      description: "Fácil acceso y estacionamiento",
      link: "/#ubicacion"
    }
  ];

  return (
    <div>
      {/* ========================================
          HERO SECTION - Premium
          ======================================== */}
      <section className="bg-white section-lg relative overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="animate-fade-in-up">
              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-secondary)] rounded-full">
                  <Star size={14} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {CLINIC_INFO.googleRating}/5
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    · {CLINIC_INFO.totalReviews} reseñas
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)]">
                  {CLINIC_INFO.city}, {CLINIC_INFO.state}
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-display mb-6">
                Tu sonrisa merece
                <span className="block text-[var(--color-accent)]">atención de excelencia</span>
              </h1>

              {/* Subheadline */}
              <p className="text-body-lg mb-8 max-w-lg">
                Odontología estética y clínica con tecnología de punta, especialistas certificados y un trato que te hará sentir en confianza.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <MessageCircle size={20} />
                  Agendar por WhatsApp
                </a>
                <a
                  href="#agendar"
                  className="btn btn-secondary btn-lg"
                >
                  <Calendar size={20} />
                  Ver disponibilidad
                </a>
              </div>

              {/* Microcopy */}
              <p className="text-body-sm flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Respuesta en menos de 2 horas en horario laboral
              </p>
            </div>

            {/* Right - Image */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={IMAGES.hero}
                  alt="Clínica dental moderna Áurea Dental en San Pedro"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-lg max-w-[220px] hidden lg:block border border-[var(--border-light)]">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  ))}
                </div>
                <p className="text-sm text-[var(--text-secondary)] italic mb-2">
                  "Excelente atención y resultados increíbles"
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  — {CLINIC_INFO.patientsServed} pacientes atendidos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          QUICK CARDS - Servicios destacados
          ======================================== */}
      <section className="bg-[var(--bg-secondary)] py-6">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickCards.map((card, index) => (
              <Link
                key={index}
                to={card.link}
                className={`card flex items-start gap-4 p-5 group ${
                  card.highlight ? 'border-[var(--color-accent)] bg-[var(--color-accent-bg)]' : ''
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  card.highlight 
                    ? 'bg-[var(--color-accent)] text-white' 
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                }`}>
                  <card.icon size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--color-accent)] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          POR QUÉ ÁUREA
          ======================================== */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 mb-4">¿Por qué elegirnos?</h2>
            <p className="text-body-lg">
              {CLINIC_INFO.yearsExperience} años de experiencia nos respaldan. Combinamos excelencia médica con tecnología avanzada y un trato genuinamente humano.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: "Especialistas Certificados",
                description: `Equipo con cédulas profesionales verificables y formación continua en las mejores instituciones.`
              },
              {
                icon: Zap,
                title: "Tecnología Digital",
                description: "Radiografías digitales, escáner 3D y planificación computarizada para resultados precisos."
              },
              {
                icon: Heart,
                title: "Trato Humano",
                description: "Te explicamos todo claramente, respondemos tus dudas y respetamos tu decisión."
              },
              {
                icon: Clock,
                title: "Respetamos tu Tiempo",
                description: "Citas puntuales, agenda digital 24/7 y confirmaciones automáticas."
              }
            ].map((item, index) => (
              <div 
                key={index} 
                className="card p-6 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center">
                  <item.icon size={24} className="text-[var(--color-accent)]" />
                </div>
                <h3 className="text-h4 mb-2">{item.title}</h3>
                <p className="text-body-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          SERVICIOS PRINCIPALES
          ======================================== */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-h2 mb-3">Tratamientos</h2>
              <p className="text-body-lg max-w-xl">
                Soluciones integrales para tu salud bucal, desde prevención hasta estética avanzada.
              </p>
            </div>
            <Link to="/servicios" className="btn btn-secondary">
              Ver todos los servicios
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                to={`/servicios#${service.id}`}
                className="card card-elevated p-0 overflow-hidden group"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-h4 mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-body-sm mb-4">{service.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-muted)]">
                      {service.duration} · {service.sessions}
                    </span>
                    <span className="text-sm font-medium text-[var(--color-accent)] flex items-center gap-1 group-hover:gap-2 transition-all">
                      Ver más <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          CÓMO FUNCIONA TU PRIMERA VISITA
          ======================================== */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 mb-4">Cómo funciona tu primera visita</h2>
            <p className="text-body-lg">
              Un proceso simple y sin presión. Tú decides cuándo avanzar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FIRST_VISIT_STEPS.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Connector line */}
                {index < FIRST_VISIT_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-64px)] h-0.5 bg-[var(--border-light)]" />
                )}
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-primary)] text-white rounded-full flex items-center justify-center text-2xl font-bold relative z-10">
                    {step.step}
                  </div>
                  <h3 className="text-h4 mb-2">{step.title}</h3>
                  <p className="text-body-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          TESTIMONIOS
          ======================================== */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  ))}
                </div>
                <span className="text-lg font-semibold">{CLINIC_INFO.googleRating}/5 en Google</span>
                <span className="text-sm text-[var(--text-muted)]">
                  ({CLINIC_INFO.totalReviews} reseñas)
                </span>
              </div>
              <h2 className="text-h2 mb-3">Lo que dicen nuestros pacientes</h2>
            </div>
            <Link to="/testimonios" className="btn btn-secondary">
              Ver todos
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="card p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  ))}
                </div>
                <p className="text-body mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">{testimonial.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{testimonial.treatment}</p>
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">{testimonial.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          UBICACIÓN
          ======================================== */}
      <section id="ubicacion" className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-h2 mb-6">Ubicación</h2>
              <p className="text-body-lg mb-8">
                Estamos en una zona de fácil acceso en {CLINIC_INFO.city}, con estacionamiento disponible.
              </p>
              
              <div className="space-y-6 mb-8">
                <a 
                  href={CLINIC_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-[var(--color-accent-bg)] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={22} className="text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                      {CLINIC_INFO.address}
                    </p>
                    <p className="text-sm text-[var(--color-accent)]">Ver en Google Maps →</p>
                  </div>
                </a>

                <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[var(--color-accent-bg)] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={22} className="text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                      {CLINIC_INFO.phone}
                    </p>
                    <p className="text-sm text-[var(--text-muted)]">Llamar ahora</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--color-accent-bg)] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={22} className="text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">Horarios</p>
                    <p className="text-sm text-[var(--text-muted)]">{CLINIC_INFO.hours.weekdays}</p>
                    <p className="text-sm text-[var(--text-muted)]">{CLINIC_INFO.hours.saturday}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
              <iframe
                src={CLINIC_INFO.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Áurea Dental"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          FORMULARIO DE CITA
          ======================================== */}
      <section id="agendar" className="section bg-[var(--bg-dark)] text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="text-h2 text-white mb-6">Agenda tu valoración</h2>
              <p className="text-gray-300 text-lg mb-8">
                El primer paso hacia tu mejor sonrisa. Completa el formulario y te contactaremos para confirmar tu cita.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-[var(--color-accent)]" />
                  <span className="text-gray-300">Evaluación + diagnóstico + plan personalizado</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-[var(--color-accent)]" />
                  <span className="text-gray-300">Costos claros antes de iniciar</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-[var(--color-accent)]" />
                  <span className="text-gray-300">Sin compromiso ni presión</span>
                </div>
              </div>

              <div className="p-6 bg-white/10 rounded-xl">
                <p className="text-sm text-gray-300 mb-4">
                  ¿Prefieres respuesta inmediata?
                </p>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp w-full"
                >
                  <MessageCircle size={20} />
                  Agendar por WhatsApp
                </a>
                <p className="text-xs text-gray-400 mt-3 text-center">
                  Respuesta en menos de 2 horas (horario laboral)
                </p>
              </div>
            </div>

            <div className="bg-white text-[var(--text-primary)] rounded-2xl p-8 shadow-xl">
              <h3 className="text-h4 mb-6">Solicita tu cita</h3>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
