import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Heart, 
  MessageCircle,
  Calendar,
  Award,
  Users,
  Shield,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { TEAM_MEMBERS, CLINIC_INFO } from '../data/mock';

const TeamPage = () => {
  const whatsappBase = `https://wa.me/${CLINIC_INFO.whatsapp}?text=`;

  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-caption text-[var(--color-accent)] mb-4">
              Nuestro Equipo
            </p>
            <h1 className="text-h1 mb-6">
              Especialistas en Estética, Ortodoncia e Implantología
            </h1>
            <p className="text-body-lg">
              Un equipo de profesionales certificados, con formación continua y más de {CLINIC_INFO.yearsExperience} años de experiencia combinada transformando sonrisas en {CLINIC_INFO.city}.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-sm bg-[var(--bg-secondary)]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award size={22} className="text-[var(--color-accent)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-1">Formación Continua</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Diplomados, certificaciones y cursos anuales en las mejores instituciones de México y el extranjero.
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart size={22} className="text-[var(--color-accent)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-1">Trato Humano</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Cada paciente es una persona, no un número. Escuchamos, explicamos y respetamos tus decisiones.
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users size={22} className="text-[var(--color-accent)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-1">Trabajo Integrado</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Colaboramos entre especialidades para ofrecerte soluciones integrales y resultados óptimos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="text-h2 mb-10 text-center">Conoce a nuestros especialistas</h2>
          
          <div className="space-y-16">
            {TEAM_MEMBERS.map((member, index) => {
              const isEven = index % 2 === 0;
              const whatsappMessage = encodeURIComponent(
                `Hola, me gustaría agendar una cita con ${member.name}. Mi nombre es ___, mi disponibilidad es ___.`
              );
              
              return (
                <div
                  key={member.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                    isEven ? '' : 'lg:[direction:rtl]'
                  }`}
                >
                  {/* Photo */}
                  <div className={isEven ? '' : 'lg:[direction:ltr]'}>
                    <div className="aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Info */}
                  <div className={isEven ? '' : 'lg:[direction:ltr]'}>
                    {/* Header */}
                    <div className="mb-6">
                      <p className="text-caption text-[var(--color-accent)] mb-2">{member.role}</p>
                      <h3 className="text-h2 mb-1">{member.name}</h3>
                      <p className="text-body text-[var(--text-muted)]">
                        {member.specialty} · {member.experience} de experiencia
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-1">{member.cedula}</p>
                    </div>

                    {/* Key Points */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-[var(--text-primary)]">Enfoque</p>
                          <p className="text-sm text-[var(--text-secondary)]">{member.focus}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-[var(--text-primary)]">Tratamientos principales</p>
                          <p className="text-sm text-[var(--text-secondary)]">{member.mainTreatments.join(' · ')}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-[var(--text-primary)]">Lo que lo distingue</p>
                          <p className="text-sm text-[var(--text-secondary)]">{member.differential}</p>
                        </div>
                      </div>
                    </div>

                    {/* Education */}
                    <div className="bg-[var(--bg-secondary)] rounded-xl p-5 mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <GraduationCap size={18} className="text-[var(--color-accent)]" />
                        <p className="text-sm font-semibold text-[var(--text-primary)]">Formación</p>
                      </div>
                      <ul className="space-y-1">
                        {member.education.map((edu, i) => (
                          <li key={i} className="text-sm text-[var(--text-secondary)]">
                            • {edu}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={`${whatsappBase}${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <MessageCircle size={18} />
                        Agendar con {member.name.split(' ')[0]}
                      </a>
                      <a
                        href={`tel:${CLINIC_INFO.phone}`}
                        className="btn btn-secondary"
                      >
                        Llamar
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology & Protocols */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-h2 mb-4">Tecnología y protocolos</h2>
            <p className="text-body-lg">
              Invertimos en equipos de última generación y seguimos protocolos estrictos para tu seguridad y comodidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Esterilización certificada",
                description: "Autoclave y protocolos de bioseguridad que cumplen normas internacionales."
              },
              {
                icon: Zap,
                title: "Radiografías digitales",
                description: "90% menos radiación que métodos tradicionales, resultados inmediatos."
              },
              {
                icon: Award,
                title: "Escáner intraoral 3D",
                description: "Moldes digitales sin incomodidad para ortodoncia y prótesis."
              },
              {
                icon: Heart,
                title: "Planificación digital",
                description: "Simulamos resultados antes de iniciar para que apruebes el diseño."
              }
            ].map((item, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-[var(--color-accent-bg)] rounded-xl flex items-center justify-center">
                  <item.icon size={22} className="text-[var(--color-accent)]" />
                </div>
                <h3 className="font-semibold text-[var(--text-primary)] mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 mb-8 text-center">Nuestro compromiso contigo</h2>
            
            <div className="space-y-6">
              {[
                {
                  title: "Escuchamos primero",
                  description: "Antes de proponer cualquier tratamiento, queremos entender tus preocupaciones, expectativas y experiencias previas. Tu comodidad es nuestra prioridad."
                },
                {
                  title: "Explicamos con claridad",
                  description: "Te mostramos con pantallas y modelos exactamente qué haremos y por qué. Sin tecnicismos innecesarios, en un lenguaje que entiendas."
                },
                {
                  title: "Resolvemos tus dudas",
                  description: "No hay preguntas tontas. Desde costos hasta tiempos de recuperación, estamos aquí para darte toda la información que necesitas."
                },
                {
                  title: "Transparencia en costos",
                  description: "Antes de iniciar cualquier tratamiento, recibes un presupuesto detallado por escrito. Sin sorpresas ni costos ocultos."
                }
              ].map((item, index) => (
                <div key={index} className="card p-6">
                  <h3 className="text-h4 mb-2">{item.title}</h3>
                  <p className="text-body">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-[var(--bg-dark)] text-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-h2 text-white mb-6">Conoce al equipo en persona</h2>
            <p className="text-gray-300 text-lg mb-4">
              La mejor manera de conocernos es agendando una valoración. Te daremos la bienvenida, conocerás nuestras instalaciones y resolverás cualquier duda.
            </p>
            <p className="text-gray-400 mb-8">
              <strong className="text-white">Incluye:</strong> Evaluación completa + diagnóstico + plan por escrito · Sin compromiso
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hola, me gustaría agendar una valoración para conocer la clínica.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={20} />
                Agendar por WhatsApp
              </a>
              <Link to="/#agendar" className="btn btn-lg bg-white text-[var(--text-primary)] hover:bg-gray-100">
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

export default TeamPage;
