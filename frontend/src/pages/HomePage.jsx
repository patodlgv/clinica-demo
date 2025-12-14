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
  MessageCircle
} from 'lucide-react';
import { CLINIC_INFO, SERVICES, TESTIMONIALS, IMAGES } from '../data/mock';
import AppointmentForm from '../components/shared/AppointmentForm';

const HomePage = () => {
  const featuredServices = SERVICES.slice(0, 4);
  const featuredTestimonials = TESTIMONIALS.slice(0, 3);

  const whyUsFeatures = [
    {
      icon: Shield,
      title: 'Experiencia Certificada',
      description: 'Más de 15 años transformando sonrisas con especialistas certificados.'
    },
    {
      icon: Zap,
      title: 'Tecnología de Punta',
      description: 'Equipos de última generación para diagnósticos precisos y tratamientos eficientes.'
    },
    {
      icon: Heart,
      title: 'Trato Humano',
      description: 'Entendemos tus preocupaciones y creamos un ambiente de confianza y tranquilidad.'
    },
    {
      icon: Clock,
      title: 'Puntualidad',
      description: 'Respetamos tu tiempo. Citas puntuales y tiempos de espera mínimos.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[var(--bg-primary)] py-20 lg:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="animate-fade-in-up">
              <p className="body-small uppercase tracking-widest mb-4 text-[var(--accent-gold)]">
                Odontología integral y estética
              </p>
              <h1 className="hero-large mb-6">
                Tu sonrisa, en manos de expertos con agenda digital 24/7
              </h1>
              <p className="body-large mb-8">
                En Áurea Dental combinamos atención médica de excelencia con la comodidad de agendar tu cita en cualquier momento. Tecnología avanzada y trato humano para pacientes que valoran su tiempo y su salud.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20gustaría%20agendar%20una%20cita%20en%20Áurea%20Dental`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  Agendar por WhatsApp
                </a>
                <a
                  href="#agendar"
                  className="btn-primary"
                >
                  <Calendar size={18} />
                  Agendar en Línea
                </a>
              </div>
              
              <p className="body-small">
                Respuesta rápida en horario laboral • Sin compromiso
              </p>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGES.hero}
                  alt="Clínica dental moderna Áurea Dental"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-[var(--bg-primary)] p-6 shadow-lg max-w-[240px] hidden lg:block">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
                  ))}
                </div>
                <p className="body-small text-[var(--text-primary)]">
                  "El mejor equipo dental que he conocido"
                </p>
                <p className="body-small mt-2">
                  — Más de 500 pacientes satisfechos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Aurea Section */}
      <section className="bg-[var(--bg-secondary)] py-20 lg:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="heading-1 mb-4">Por qué Áurea Dental</h2>
            <p className="body-large">
              Nos distinguimos por ofrecer una experiencia dental diferente, donde la excelencia médica se encuentra con la calidez humana.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUsFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="bg-[var(--bg-primary)] p-8 transition-transform hover:-translate-y-1"
              >
                <feature.icon 
                  size={32} 
                  strokeWidth={1.5}
                  className="text-[var(--text-primary)] mb-5" 
                />
                <h3 className="heading-3 mb-3">{feature.title}</h3>
                <p className="body-regular">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="bg-[var(--bg-primary)] py-20 lg:py-24">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="heading-1 mb-4">Tratamientos Principales</h2>
              <p className="body-large max-w-xl">
                Ofrecemos soluciones integrales para tu salud bucal, desde prevención hasta estética avanzada.
              </p>
            </div>
            <Link to="/servicios" className="btn-secondary flex items-center gap-2">
              Ver todos los servicios
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                to={`/servicios#${service.id}`}
                className="group bg-[var(--bg-secondary)] p-8 transition-all hover:shadow-md"
              >
                <h3 className="heading-2 mb-3 group-hover:text-[var(--accent-gold)] transition-colors">
                  {service.title}
                </h3>
                <p className="body-regular mb-4">{service.shortDescription}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                  Saber más
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="bg-[var(--bg-secondary)] py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGES.clinic1}
                  alt="Equipo tecnológico moderno"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="heading-1 mb-6">Tecnología y Comodidad</h2>
              <p className="body-large mb-6">
                Invertimos en los mejores equipos para ofrecerte diagnósticos precisos y tratamientos más rápidos y cómodos.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--accent-gold-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap size={14} className="text-[var(--text-primary)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Radiografías digitales</p>
                    <p className="body-small">Menor radiación, resultados inmediatos y mayor precisión diagnóstica.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--accent-gold-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap size={14} className="text-[var(--text-primary)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Escáner intraoral 3D</p>
                    <p className="body-small">Moldes digitales sin incomodidades, perfectos para ortodoncia y prótesis.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--accent-gold-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap size={14} className="text-[var(--text-primary)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Procedimientos mínimamente invasivos</p>
                    <p className="body-small">Menos molestias, recuperación más rápida y resultados superiores.</p>
                  </div>
                </li>
              </ul>
              <p className="body-regular italic border-l-2 border-[var(--accent-gold)] pl-4">
                "Entendemos que muchas personas sienten ansiedad al visitar al dentista. Nuestra tecnología y ambiente están diseñados para que tu experiencia sea lo más tranquila posible."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Scheduling Section */}
      <section className="bg-[var(--bg-primary)] py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="heading-1 mb-6">Agenda Digital Inteligente</h2>
              <p className="body-large mb-6">
                Tu tiempo es valioso. Por eso hacemos que agendar sea tan fácil como enviar un mensaje.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Calendar size={20} className="text-[var(--accent-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Disponible 24/7</p>
                    <p className="body-small">Agenda tu cita desde cualquier dispositivo, a cualquier hora.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle size={20} className="text-[var(--accent-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Confirmación por WhatsApp</p>
                    <p className="body-small">Recibe confirmación inmediata y recordatorios antes de tu cita.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={20} className="text-[var(--accent-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Sin esperas innecesarias</p>
                    <p className="body-small">Optimizamos nuestra agenda para que seas atendido a tiempo.</p>
                  </div>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20gustaría%20agendar%20una%20cita`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
                <a
                  href={CLINIC_INFO.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Agendar en Línea
                </a>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-square overflow-hidden">
                <img
                  src={IMAGES.consultation}
                  alt="Consulta dental profesional"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="bg-[var(--bg-secondary)] py-20 lg:py-24">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="heading-1 mb-4">Lo que dicen nuestros pacientes</h2>
              <p className="body-large max-w-xl">
                La confianza de nuestros pacientes es nuestro mayor logro.
              </p>
            </div>
            <Link to="/testimonios" className="btn-secondary flex items-center gap-2">
              Ver todos los testimonios
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-[var(--bg-primary)] p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
                  ))}
                </div>
                <p className="body-regular mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-medium text-[var(--text-primary)]">{testimonial.name}</p>
                  <p className="body-small">{testimonial.treatment}</p>
                </div>
                {testimonial.placeholder && (
                  <p className="body-small mt-4 text-[var(--text-light)]">[Testimonio placeholder]</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="bg-[var(--bg-primary)] py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="heading-1 mb-6">Ubicación y Contacto</h2>
              <p className="body-large mb-8">
                Estamos ubicados en una zona de fácil acceso en Monterrey. Visítanos o contáctanos para cualquier duda.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="text-[var(--accent-gold)] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)] mb-1">Dirección</p>
                    <p className="body-regular">{CLINIC_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={24} className="text-[var(--accent-gold)] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)] mb-1">Teléfono</p>
                    <a href={`tel:${CLINIC_INFO.phone}`} className="body-regular hover:text-[var(--text-primary)]">
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={24} className="text-[var(--accent-gold)] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)] mb-1">Horarios</p>
                    <p className="body-regular">{CLINIC_INFO.hours.weekdays}</p>
                    <p className="body-regular">{CLINIC_INFO.hours.saturday}</p>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20tengo%20una%20pregunta%20sobre%20sus%20servicios`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex"
              >
                <MessageCircle size={18} />
                Escríbenos por WhatsApp
              </a>
            </div>

            <div>
              <div className="aspect-[4/3] bg-[var(--bg-subtle)]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.0!2d-100.31!3d25.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQwJzE5LjQiTiAxMDDCsDE4JzM2LjAiVw!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Áurea Dental"
                ></iframe>
              </div>
              <p className="body-small mt-3 text-center">
                {CLINIC_INFO.address}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA / Appointment Form */}
      <section id="agendar" className="bg-[var(--bg-secondary)] py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="heading-1 mb-6">Agenda tu Cita Hoy</h2>
              <p className="body-large mb-6">
                Da el primer paso hacia una sonrisa más saludable. Completa el formulario y nos pondremos en contacto contigo para confirmar tu cita.
              </p>
              <p className="body-regular mb-8">
                También puedes agendar directamente por WhatsApp si prefieres una respuesta inmediata durante nuestro horario de atención.
              </p>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20gustaría%20agendar%20una%20cita%20en%20Áurea%20Dental`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex"
              >
                <MessageCircle size={18} />
                Agendar por WhatsApp
              </a>

              <div className="mt-8 pt-8 border-t border-[var(--border-light)]">
                <p className="body-small mb-4">O agenda usando un enlace externo:</p>
                <a
                  href={CLINIC_INFO.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  Abrir agenda externa
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div className="bg-[var(--bg-primary)] p-8 lg:p-10">
              <h3 className="heading-2 mb-6">Solicita tu Cita</h3>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;