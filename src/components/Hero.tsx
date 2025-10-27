'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import HeroBackground from './hero/HeroBackground';
import ScrollingBanner from './hero/ScrollingBanner';
import FloatingElements from './hero/FloatingElements';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const adjectiveRef = useRef<HTMLSpanElement>(null);
  const adjectiveIndexRef = useRef(0);

  const [currentAdjectiveIndex, setCurrentAdjectiveIndex] = useState(0);
  const adjectives = ['créatif', 'moderne', 'innovant', 'passionné'];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Détecter si on est sur mobile pour adapter les animations
      const isMobile = window.innerWidth < 768;

      // Timeline principale avec une séquence fluide et orchestrée
      const masterTimeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.2 // Petit délai initial pour que tout soit prêt
      });

      // 1. D'abord, faire apparaître l'image avec un effet doux et élégant
      masterTimeline.fromTo(
        imageRef.current,
        {
          scale: isMobile ? 0.95 : 0.9,
          opacity: 0,
          y: isMobile ? 20 : 30,
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: isMobile ? 0.8 : 1.2,
          ease: 'power2.out',
        }
      );

      // 2. Ensuite le titre avec un stagger fluide sur chaque ligne
      masterTimeline.fromTo(
        titleRef.current?.children || [],
        {
          y: isMobile ? 30 : 50,
          opacity: 0,
          rotateX: isMobile ? 0 : -15, // Pas de 3D sur mobile
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: isMobile ? 0.7 : 0.9,
          stagger: isMobile ? 0.1 : 0.15,
          ease: 'power3.out',
        },
        '-=0.6'
      );

      // 3. Le sous-titre apparaît avec un effet de glissement
      masterTimeline.fromTo(
        subtitleRef.current,
        {
          y: isMobile ? 20 : 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.6 : 0.8,
          ease: 'power2.out',
        },
        '-=0.4'
      );

      // 4. Le CTA apparaît presque en même temps que le sous-titre
      masterTimeline.fromTo(
        ctaRef.current,
        {
          y: isMobile ? 15 : 20,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.2)',
        },
        '-=0.5'
      );

      // 5. Effet de hover subtil et continu sur l'image (désactivé sur mobile pour performance)
      if (!isMobile) {
        gsap.to(imageRef.current, {
          y: -10,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 2,
        });
      }

      // 6. Animation des adjectifs - version simplifiée et stable
      const cycleAdjectives = () => {
        gsap.to(adjectiveRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.5,
          ease: 'power2.inOut',
          onComplete: () => {
            // Changer le texte quand invisible
            adjectiveIndexRef.current = (adjectiveIndexRef.current + 1) % adjectives.length;
            setCurrentAdjectiveIndex(adjectiveIndexRef.current);

            // Réinitialiser la position
            gsap.set(adjectiveRef.current, { y: 20 });

            // Faire réapparaître
            gsap.to(adjectiveRef.current, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: 'power2.inOut',
              delay: 0.1,
              onComplete: () => {
                // Attendre 2.5s puis recommencer
                gsap.delayedCall(2.5, cycleAdjectives);
              }
            });
          }
        });
      };

      // Démarrer le cycle après un délai initial
      gsap.delayedCall(3, cycleAdjectives);
    }, heroRef);

    return () => ctx.revert();
  }, [adjectives.length]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] md:min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Formes animées en arrière-plan */}
      <HeroBackground />

      {/* Éléments décoratifs flottants */}
      <FloatingElements />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center py-20 sm:py-24 md:py-28 lg:py-32 min-h-[100svh] md:min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center w-full">
          {/* Partie texte - à gauche */}
          <div className="order-2 lg:order-1 space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 relative z-20 text-center lg:text-left">
            <h1
              ref={titleRef}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-foreground leading-[0.95] tracking-tight"
            >
              <span className="block">Développeur</span>
              <span className="block">
                <span className="relative inline-block">
                  Full Stack
                  <svg
                    className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-3 sm:h-4"
                    viewBox="0 0 300 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 10C50 2 100 2 150 6C200 10 250 4 298 8"
                      stroke="#FF6B35"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
              <span className="block text-primary relative inline-block">
                <span ref={adjectiveRef} className="inline-block">
                  {adjectives[currentAdjectiveIndex]}
                </span>
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-base sm:text-lg md:text-xl font-sans text-foreground/70 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Je conçois et développe des applications web{' '}
              <span className="relative inline-block font-semibold text-accent">
                modernes
                <span className="absolute bottom-0 left-0 w-full h-0.5 sm:h-1 bg-accent/30" />
              </span>
              , des SaaS et des{' '}
              <span className="relative inline-block font-semibold text-secondary">
                solutions sur mesure
                <span className="absolute -bottom-1 left-0 w-full h-1.5 sm:h-2 bg-secondary/20 -z-10 skew-y-1" />
              </span>
            </p>

            <div className="flex justify-center lg:justify-start">
              <a
                ref={ctaRef}
                href="#projects"
                className="relative z-30 inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-background font-sans font-bold text-sm sm:text-base rounded-full hover:bg-secondary transition-all duration-300 shadow-[0_0_30px_rgba(255,107,53,0.3)] hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] active:scale-95 sm:hover:scale-105 group"
              >
                Découvrir mon travail
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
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
              </a>
            </div>
          </div>

          {/* Photo - à droite avec cadre subtil */}
          <div className="order-1 lg:order-2 relative flex items-center justify-center lg:justify-end mb-4 md:mb-0">
            <div className="relative w-full max-w-[260px] sm:max-w-[300px] md:max-w-[320px] lg:max-w-[380px] xl:max-w-[400px]">
              {/* Cadre avec fond dégradé très léger et ombre douce */}
              <div className="relative bg-gradient-to-br from-background/20 via-background/10 to-accent/5 backdrop-blur-sm rounded-[30px] sm:rounded-[40px] pt-3 px-3 sm:pt-4 sm:px-4 shadow-[0_15px_50px_rgba(0,0,0,0.08)] sm:shadow-[0_20px_70px_rgba(0,0,0,0.08)]">
                {/* Photo */}
                <div ref={imageRef} className="relative w-full aspect-[3/4] overflow-hidden rounded-t-[24px] rounded-b-[30px] sm:rounded-t-[32px] sm:rounded-b-[40px]">
                  <Image
                    src="/images/younes-hero.jpg"
                    alt="Younes"
                    fill
                    className="object-cover object-center"
                    priority
                    sizes="(max-width: 640px) 260px, (max-width: 768px) 300px, (max-width: 1024px) 320px, (max-width: 1280px) 380px, 400px"
                  />
                </div>
              </div>

              {/* Glow coloré derrière */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent/10 to-secondary/15 blur-[50px] sm:blur-[70px] -z-10 scale-110" />
            </div>
          </div>
        </div>
      </div>

      {/* Bannière défilante en bas */}
      <ScrollingBanner />
    </section>
  );
}
