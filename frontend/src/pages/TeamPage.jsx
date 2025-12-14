import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Heart, 
  MessageCircle,
  Calendar,
  Award,
  Users
} from 'lucide-react';
import { TEAM_MEMBERS, CLINIC_INFO } from '../data/mock';

const TeamPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <p className="body-small uppercase tracking-widest mb-4 text-[var(--accent-gold)]">
              Nuestro Equipo
            </p>
            <h1 className="hero-medium mb-6">
              Especialistas Comprometidos con tu Sonrisa
            </h1>
            <p className="body-large">
              Detrás de cada tratamiento hay un equipo de profesionales apasionados por la odontología. Nos capacitamos constantemente para ofrecerte lo mejor de la ciencia dental con el trato humano que mereces.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-[var(--bg-secondary)] py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[var(--accent-gold-light)] flex items-center justify-center flex-shrink-0">
                <Award size={20} className="text-[var(--text-primary)]" />
              </div>
              <div>
                <h3 className="heading-3 mb-1">Excelencia Académica</h3>
                <p className="body-small">Formación continua en las mejores instituciones del país.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[var(--accent-gold-light)] flex items-center justify-center flex-shrink-0">
                <Heart size={20} className="text-[var(--text-primary)]" />
              </div>
              <div>
                <h3 className="heading-3 mb-1">Vocación de Servicio</h3>
                <p className="body-small">Cada paciente es una persona, no solo un caso clínico.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[var(--accent-gold-light)] flex items-center justify-center flex-shrink-0">
                <Users size={20} className="text-[var(--text-primary)]" />
              </div>
              <div>
                <h3 className="heading-3 mb-1">Trabajo en Equipo</h3>
                <p className="body-small">Colaboramos entre especialidades para resultados integrales.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <h2 className="heading-1 mb-12 text-center">Conoce a Nuestros Especialistas</h2>
          
          <div className="space-y-16">
            {TEAM_MEMBERS.map((member, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={member.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center`}
                >
                  <div className={isEven ? '' : 'lg:order-2'}>
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={isEven ? '' : 'lg:order-1'}>
                    <div className="mb-6">
                      <h3 className="heading-1 mb-2">{member.name}</h3>
                      <p className="text-[var(--accent-gold)] font-medium mb-1">{member.role}</p>
                      <p className="body-small">{member.experience}</p>
                    </div>

                    <p className="body-large mb-6">
                      {member.bio}
                    </p>

                    <div className="bg-[var(--bg-secondary)] p-5 mb-6">
                      <div className="flex items-start gap-3">
                        <GraduationCap size={20} className="text-[var(--accent-gold)] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="body-small uppercase tracking-wider text-[var(--text-light)] mb-1">
                            Formación Académica
                          </p>
                          <p className="body-regular">{member.education}</p>
                        </div>
                      </div>
                    </div>

                    <p className="body-small text-[var(--text-light)]">
                      [Perfil placeholder para demo]
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="bg-[var(--bg-secondary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-1 mb-8 text-center">Nuestro Enfoque Contigo</h2>
            
            <div className="space-y-8">
              <div className="bg-[var(--bg-primary)] p-8">
                <h3 className="heading-2 mb-4">Escuchamos Primero</h3>
                <p className="body-regular">
                  Antes de proponer cualquier tratamiento, queremos entender tus preocupaciones, expectativas y cualquier experiencia previa que haya sido difícil. Muchos pacientes llegan con ansiedad por visitas anteriores a otros consultorios, y nuestro primer objetivo es que te sientas escuchado y comprendido.
                </p>
              </div>

              <div className="bg-[var(--bg-primary)] p-8">
                <h3 className="heading-2 mb-4">Explicamos Todo con Claridad</h3>
                <p className="body-regular">
                  Creemos que un paciente informado es un paciente tranquilo. Te explicaremos cada paso del tratamiento en un lenguaje claro, sin tecnicismos innecesarios. Usarás nuestras pantallas y modelos para ver exactamente qué haremos y por qué.
                </p>
              </div>

              <div className="bg-[var(--bg-primary)] p-8">
                <h3 className="heading-2 mb-4">Resolvemos Tus Dudas</h3>
                <p className="body-regular">
                  No hay preguntas tontas cuando se trata de tu salud. Desde costos hasta tiempos de recuperación, desde alternativas de tratamiento hasta cuidados en casa — estamos aquí para darte toda la información que necesitas para tomar la mejor decisión.
                </p>
              </div>

              <div className="bg-[var(--bg-primary)] p-8">
                <h3 className="heading-2 mb-4">Te Acompañamos en el Proceso</h3>
                <p className="body-regular">
                  Tu tratamiento no termina cuando sales del consultorio. Te damos seguimiento, recordatorios de citas y estamos disponibles para cualquier duda que surja durante tu recuperación o tratamiento continuo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[var(--bg-primary)] py-16 lg:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Conoce a Nuestro Equipo en Persona</h2>
            <p className="body-large mb-8">
              La mejor manera de conocernos es agendando una valoración inicial. Te daremos la bienvenida, conocerás nuestras instalaciones y podrás resolver cualquier duda directamente con nuestros especialistas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20gustaría%20agendar%20una%20valoración%20inicial`}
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

export default TeamPage;