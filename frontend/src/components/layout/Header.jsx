import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Calendar, Star } from 'lucide-react';
import { CLINIC_INFO } from '../../data/mock';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const whatsappMessage = encodeURIComponent(
    `Hola, quiero agendar una valoración en Áurea Dental. Mi nombre es ___, busco ___, mi disponibilidad es ___.`
  );

  return (
    <>
      {/* Main Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm' 
            : 'bg-white'
        }`}
        style={{ height: '72px' }}
      >
        <nav className="container h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Á</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-[var(--text-primary)] leading-tight">
                Áurea Dental
              </span>
              <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                Integral
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={`relative text-sm font-medium py-2 transition-colors ${
                    isActive(item.href)
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[var(--color-accent)] rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Right Section */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Trust Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-secondary)] rounded-full">
              <Star size={14} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {CLINIC_INFO.googleRating}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                Google
              </span>
            </div>

            {/* Phone */}
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Phone size={16} />
              <span className="hidden xl:inline">{CLINIC_INFO.phone}</span>
            </a>

            {/* CTA Button */}
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Calendar size={16} />
              Agendar Cita
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -mr-2 text-[var(--text-primary)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menú"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed top-[72px] left-0 right-0 z-40 bg-white border-b border-[var(--border-light)] lg:hidden transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="container py-6">
          <ul className="flex flex-col gap-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={`block py-3 px-4 rounded-lg text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Trust Badge Mobile */}
          <div className="flex items-center gap-2 mt-6 pt-6 border-t border-[var(--border-light)]">
            <div className="flex items-center gap-1">
              <Star size={16} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
              <span className="font-semibold">{CLINIC_INFO.googleRating}/5</span>
            </div>
            <span className="text-sm text-[var(--text-muted)]">
              · {CLINIC_INFO.totalReviews} reseñas en Google
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-[var(--border-light)] safe-area-bottom">
        <div className="grid grid-cols-3 divide-x divide-[var(--border-light)]">
          {/* Call */}
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="flex flex-col items-center justify-center py-3 text-[var(--text-secondary)] active:bg-[var(--bg-secondary)] transition-colors"
          >
            <Phone size={20} />
            <span className="text-xs mt-1 font-medium">Llamar</span>
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-3 text-[#25D366] active:bg-green-50 transition-colors"
          >
            <MessageCircle size={20} />
            <span className="text-xs mt-1 font-medium">WhatsApp</span>
          </a>

          {/* Agenda */}
          <Link
            to="/#agendar"
            className="flex flex-col items-center justify-center py-3 bg-[var(--color-primary)] text-white active:bg-black transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Calendar size={20} />
            <span className="text-xs mt-1 font-medium">Agendar</span>
          </Link>
        </div>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-[72px]" />

      {/* Spacer for mobile bottom bar */}
      <div className="h-[72px] lg:hidden" />
    </>
  );
};

export default Header;
