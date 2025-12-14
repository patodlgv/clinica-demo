import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-light)]">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="text-xl font-medium text-[var(--text-primary)]">
                Áurea Dental
              </span>
              <span className="block text-xs text-[var(--text-light)] tracking-wide">
                Integral
              </span>
            </Link>
            <p className="body-small mb-6">
              Odontología estética y clínica con agenda digital para pacientes exigentes.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="heading-3 mb-4">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="body-regular hover:text-[var(--text-primary)] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="body-regular hover:text-[var(--text-primary)] transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link to="/equipo" className="body-regular hover:text-[var(--text-primary)] transition-colors">
                  Equipo
                </Link>
              </li>
              <li>
                <Link to="/testimonios" className="body-regular hover:text-[var(--text-primary)] transition-colors">
                  Testimonios
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="heading-3 mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="flex items-start gap-3 body-regular hover:text-[var(--text-primary)] transition-colors"
                >
                  <Phone size={18} className="mt-0.5 flex-shrink-0" />
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-start gap-3 body-regular hover:text-[var(--text-primary)] transition-colors"
                >
                  <Mail size={18} className="mt-0.5 flex-shrink-0" />
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 body-regular">
                  <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                  {CLINIC_INFO.address}
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="heading-3 mb-4">Horarios</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3 body-regular">
                <Clock size={18} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p>{CLINIC_INFO.hours.weekdays}</p>
                  <p>{CLINIC_INFO.hours.saturday}</p>
                  <p>{CLINIC_INFO.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border-light)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="body-small">
            © {currentYear} Áurea Dental Integral. Todos los derechos reservados.
          </p>
          <p className="body-small">
            Demo creada para demostración de servicios.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;