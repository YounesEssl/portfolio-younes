'use client';

import { useState, useEffect } from 'react';
import { gsap } from 'gsap';

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation du menu mobile
  useEffect(() => {
    if (isMenuOpen) {
      // Bloquer le scroll du body
      document.body.style.overflow = 'hidden';

      // Timeline pour l'animation d'ouverture - ACCÉLÉRÉE
      const tl = gsap.timeline();

      // Animation de l'overlay - plus rapide
      tl.fromTo(
        '.mobile-menu',
        {
          clipPath: 'circle(0% at 100% 0%)',
          opacity: 0
        },
        {
          clipPath: 'circle(150% at 100% 0%)',
          opacity: 1,
          duration: 0.35, // Réduit de 0.6s à 0.35s
          ease: 'power3.out'
        }
      );

      // Animation des formes d'arrière-plan - plus rapide
      tl.fromTo(
        '.mobile-menu > div:first-child > div',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4, // Réduit de 0.8s à 0.4s
          stagger: 0.05, // Réduit de 0.1s à 0.05s
          ease: 'back.out(1.3)',
        },
        '-=0.2'
      );

      // Animation du header - plus rapide
      tl.fromTo(
        '.mobile-menu .flex.items-center.justify-between',
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.25, // Réduit de 0.4s à 0.25s
          ease: 'power2.out',
        },
        '-=0.25'
      );

      // Animation des liens - plus rapide et snappy
      tl.fromTo(
        '.mobile-menu-link',
        {
          opacity: 0,
          y: 20,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3, // Réduit de 0.5s à 0.3s
          stagger: 0.05, // Réduit de 0.08s à 0.05s
          ease: 'back.out(1.3)',
        },
        '-=0.15'
      );

      // Animation du texte décoratif - plus rapide
      tl.fromTo(
        '.mobile-menu nav > div',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.25, // Réduit de 0.4s à 0.25s
          ease: 'power2.out',
        },
        '-=0.2'
      );

    } else {
      // Débloquer le scroll
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-6">
        {/* Desktop Navigation - centrée */}
        <div className="hidden md:flex items-center justify-center gap-6 lg:gap-8">
          <a
            href="#"
            className="text-2xl font-heading font-bold text-foreground hover:text-primary transition-colors"
          >
            Y.
          </a>
          <span className="w-px h-6 bg-foreground/20" />
          <a
            href="#about"
            className="text-base font-sans font-medium text-foreground hover:text-primary transition-colors"
          >
            About
          </a>
          <a
            href="#projects"
            className="text-base font-sans font-medium text-foreground hover:text-primary transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-2.5 bg-primary text-background font-sans font-medium rounded-full hover:bg-secondary transition-all duration-300 hover:scale-105"
          >
            Contact
          </a>
        </div>

        {/* Mobile Navigation - Logo + Hamburger */}
        <div className="flex md:hidden items-center justify-between">
          <a
            href="#"
            className="text-2xl font-heading font-bold text-foreground hover:text-primary transition-colors"
          >
            Y.
          </a>

          {/* Hamburger Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative w-11 h-11 flex items-center justify-center rounded-xl hover:bg-primary/10 active:scale-95 transition-all duration-200 group"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-foreground rounded-full transition-all duration-200 group-hover:bg-primary ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-foreground rounded-full transition-all duration-200 group-hover:bg-primary ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-foreground rounded-full transition-all duration-200 group-hover:bg-primary ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>

            {/* Cercle décoratif au hover */}
            <div className="absolute inset-0 rounded-xl border-2 border-primary/0 group-hover:border-primary/20 transition-all duration-200" />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="mobile-menu fixed inset-0 top-0 bg-gradient-to-br from-background via-background to-background/95 backdrop-blur-sm md:hidden z-50">
            {/* Formes animées en arrière-plan du menu */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-20 right-10 w-[200px] h-[200px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-32 left-10 w-[250px] h-[250px] bg-gradient-to-tr from-accent/20 to-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* Contenu du menu */}
            <div className="relative h-full flex flex-col">
              {/* Header du menu (logo + close button) */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-foreground/10 backdrop-blur-md bg-background/50">
                <a
                  href="#"
                  onClick={closeMenu}
                  className="text-2xl font-heading font-bold text-foreground hover:text-primary transition-colors"
                >
                  Y.
                </a>
                <button
                  onClick={closeMenu}
                  className="relative w-11 h-11 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:rotate-90 active:scale-95 transition-all duration-200 group"
                  aria-label="Close menu"
                >
                  <div className="w-6 h-6 relative">
                    <span className="absolute top-1/2 left-0 w-full h-0.5 bg-foreground group-hover:bg-primary rounded-full rotate-45 -translate-y-1/2 transition-colors duration-200" />
                    <span className="absolute top-1/2 left-0 w-full h-0.5 bg-foreground group-hover:bg-primary rounded-full -rotate-45 -translate-y-1/2 transition-colors duration-200" />
                  </div>
                  <div className="absolute inset-0 rounded-xl border-2 border-primary/0 group-hover:border-primary/20 transition-all duration-200" />
                </button>
              </div>

              {/* Navigation links */}
              <nav className="flex-1 flex flex-col items-center justify-center gap-2 px-6 pb-20">
                <a
                  href="#about"
                  onClick={closeMenu}
                  className="mobile-menu-link group relative w-full max-w-sm py-5 px-10 text-left overflow-hidden rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-foreground/5 to-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <div className="relative flex items-center gap-4">
                    <span className="text-sm font-mono text-primary/60 group-hover:text-primary transition-colors duration-150">01</span>
                    <span className="text-3xl sm:text-4xl font-heading font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                      About
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-10 w-0 group-hover:w-16 h-1 bg-primary rounded-full transition-all duration-200" />
                </a>

                <a
                  href="#projects"
                  onClick={closeMenu}
                  className="mobile-menu-link group relative w-full max-w-sm py-5 px-10 text-left overflow-hidden rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-foreground/5 to-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <div className="relative flex items-center gap-4">
                    <span className="text-sm font-mono text-primary/60 group-hover:text-primary transition-colors duration-150">02</span>
                    <span className="text-3xl sm:text-4xl font-heading font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                      Projects
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-10 w-0 group-hover:w-16 h-1 bg-primary rounded-full transition-all duration-200" />
                </a>

                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="mobile-menu-link group relative w-full max-w-sm mt-6 py-5 px-10 text-center bg-primary text-background font-sans font-bold text-xl rounded-full hover:bg-secondary transition-all duration-200 hover:scale-110 shadow-[0_0_30px_rgba(255,107,53,0.3)] hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] active:scale-95"
                >
                  <span className="relative flex items-center justify-center gap-2">
                    Contact
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </a>

                {/* Texte décoratif */}
                <div className="mt-12 text-center space-y-2">
                  <p className="text-sm text-foreground/40 font-sans">
                    Prêt à collaborer ?
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                    <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                  </div>
                </div>
              </nav>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
