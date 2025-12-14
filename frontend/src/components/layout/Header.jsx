import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../../data/mock';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Equipo', href: '/equipo' },
    { name: 'Testimonios', href: '/testimonios' },
  ];

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <header className="bg-[var(--bg-primary)] border-b border-[var(--border-light)] sticky top-0 z-50">
      <nav className="container flex items-center justify-between py-5">
        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <span className="text-xl font-medium tracking-tight text-[var(--text-primary)]">
            Áurea Dental
          </span>
          <span className="text-xs text-[var(--text-light)] tracking-wide">
            Integral
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-10">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link
                to={item.href}
                className={`relative text-sm font-medium py-2 transition-colors ${
                  isActive(item.href)
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[var(--text-primary)]" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Phone size={16} />
            {CLINIC_INFO.phone}
          </a>
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20gustaría%20agendar%20una%20cita`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm py-3 px-6"
          >
            Agendar Cita
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 text-[var(--text-primary)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--border-light)] bg-[var(--bg-primary)]">
          <div className="container py-6">
            <ul className="flex flex-col gap-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`block py-2 text-base ${
                      isActive(item.href)
                        ? 'text-[var(--text-primary)] font-medium'
                        : 'text-[var(--text-secondary)]'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-[var(--border-light)] flex flex-col gap-3">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
              >
                <Phone size={16} />
                {CLINIC_INFO.phone}
              </a>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hola,%20me%20gustaría%20agendar%20una%20cita`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Agendar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;