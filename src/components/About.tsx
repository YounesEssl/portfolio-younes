'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface World {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  learnings: string;
  color: string;
  icon: string;
  gradient: string;
}

const worlds: World[] = [
  {
    id: 'airbus',
    title: 'Airbus',
    subtitle: 'Le géant industriel',
    description: 'Processus formalisés, chaînes de développement structurées, code reviews multi-niveaux. Les enjeux du grand groupe : fiabilité, maintenabilité et déploiement à l\'échelle.',
    learnings: 'La rigueur et la scalabilité',
    color: '#0066CC',
    icon: '✈️',
    gradient: 'from-blue-500/20 via-blue-600/10 to-blue-700/5'
  },
  {
    id: 'startups',
    title: 'Startups',
    subtitle: 'L\'agilité incarnée',
    description: 'Missions freelance pour des startups où les équipes réduites, les sprints rapides et l\'exécution immédiate sont la norme.',
    learnings: 'La rapidité d\'exécution',
    color: '#FF6B35',
    icon: '🚀',
    gradient: 'from-orange-500/20 via-orange-600/10 to-orange-700/5'
  },
  {
    id: 'freelance',
    title: 'Freelance',
    subtitle: 'Multiples projets',
    description: 'Projets variés via Sepefrei (junior entreprise) et missions indépendantes. De la négociation client au déploiement final.',
    learnings: 'L\'autonomie totale',
    color: '#2EC4B6',
    icon: '💼',
    gradient: 'from-teal-500/20 via-teal-600/10 to-teal-700/5'
  }
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [activeWorld, setActiveWorld] = useState<string | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 1024;

      // Initialiser les éléments à leur état visible
      gsap.set([headerRef.current, '.about-text', '.world-card'], { clearProps: 'all' });

      // Animation d'entrée du header
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
          onEnter: () => setHasAnimated(true)
        }
      });

      // Fade in du header
      tl.from(headerRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'all'
      });

      // Animation des paragraphes
      tl.from('.about-text', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        clearProps: 'all'
      }, '-=0.5');

      // Animation des cards
      tl.from('.world-card', {
        y: isMobile ? 30 : 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.2)',
        clearProps: 'all'
      }, '-=0.4');

    }, sectionRef);

    return () => {
      ctx.revert();
      // S'assurer que les éléments restent visibles après le nettoyage
      gsap.set([headerRef.current, '.about-text', '.world-card'], { clearProps: 'all' });
    };
  }, []);


  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-20 md:py-32 overflow-hidden bg-background"
    >
      {/* Background decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-secondary/10 to-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div ref={headerRef} className="max-w-4xl mx-auto mb-16 md:mb-24">

          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-mono font-medium text-primary">À propos</span>
          </div>

          {/* Greeting */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6 leading-tight">
            Hey, moi c'est <span className="relative inline-block">
              <span className="relative z-10 text-primary">Younes</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/20 -rotate-1" />
            </span> 👋
          </h2>

          {/* Main intro text */}
          <div className="space-y-6 text-base md:text-lg text-foreground/80 leading-relaxed">
            <p className="about-text">
              Développeur full-stack de <span className="font-semibold text-primary">22 ans</span> qui ne croit pas au parcours linéaire.
              Actuellement en alternance chez <span className="font-semibold text-foreground">Airbus</span> et étudiant à <span className="font-semibold text-foreground">EFREI Paris</span>,
              je mène en parallèle une activité de freelance depuis <span className="font-semibold text-secondary">2 ans</span>.
            </p>

            <p className="about-text text-foreground/70">
              Mon terrain de jeu : du géant industriel Airbus aux startups agiles, en passant par de nombreux projets freelance
              (via Sepefrei, la junior entreprise de mon école, et en indépendant). Cette diversité volontaire me permet d'appréhender le développement sous tous ses angles.
            </p>

            <p className="about-text text-lg md:text-xl font-medium text-foreground italic">
              Pourquoi cette approche ? Parce que chaque environnement enseigne des choses que les autres n'enseignent pas.
            </p>
          </div>
        </div>

        {/* Three Worlds Section */}
        <div ref={cardsRef} className="max-w-6xl mx-auto">

          {/* Section title */}
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">
              Mes trois univers
            </h3>
            <div className="w-20 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full" />
          </div>

          {/* World Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {worlds.map((world) => (
              <div
                key={world.id}
                className={`world-card group relative bg-white/80 backdrop-blur-sm border-2 transition-all duration-500 rounded-2xl overflow-hidden cursor-pointer
                  ${activeWorld === world.id
                    ? 'border-opacity-100 scale-105 shadow-2xl'
                    : 'border-foreground/10 hover:border-opacity-30 hover:scale-102'
                  }`}
                style={{
                  borderColor: activeWorld === world.id ? world.color : undefined,
                  boxShadow: activeWorld === world.id ? `0 20px 60px ${world.color}30` : undefined
                }}
                onMouseEnter={() => setActiveWorld(world.id)}
                onMouseLeave={() => setActiveWorld(null)}
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${world.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Content */}
                <div className="relative p-6 md:p-8 h-full flex flex-col">

                  {/* Icon */}
                  <div className="text-5xl md:text-6xl mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    {world.icon}
                  </div>

                  {/* Title */}
                  <h4 className="text-2xl md:text-3xl font-heading font-bold mb-2 transition-colors duration-300"
                    style={{ color: activeWorld === world.id ? world.color : undefined }}
                  >
                    {world.title}
                  </h4>

                  {/* Subtitle */}
                  <p className="text-sm font-mono text-foreground/60 mb-4">
                    {world.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm md:text-base text-foreground/70 mb-6 leading-relaxed flex-grow">
                    {world.description}
                  </p>

                  {/* Learning badge */}
                  <div className="pt-4 border-t border-foreground/10">
                    <div className="inline-flex items-center gap-2 px-3 py-2 bg-foreground/5 rounded-lg border border-foreground/10 group-hover:border-opacity-30 transition-all duration-300"
                      style={{
                        borderColor: activeWorld === world.id ? world.color + '40' : undefined,
                        backgroundColor: activeWorld === world.id ? world.color + '10' : undefined
                      }}
                    >
                      <span className="text-xl">💡</span>
                      <div>
                        <p className="text-xs text-foreground/50 font-mono">J'y apprends</p>
                        <p className="text-sm font-semibold" style={{ color: activeWorld === world.id ? world.color : undefined }}>
                          {world.learnings}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Decorative corner accent */}
                  <div
                    className="absolute top-0 right-0 w-20 h-20 opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at top right, ${world.color} 0%, transparent 70%)`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom statement */}
          <div className="mt-16 text-center max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              Mon quotidien : <span className="font-semibold text-primary">jongler entre cours d'ingénierie, projets professionnels et clients freelance</span>.
              Intense, mais c'est cette énergie qui me fait avancer.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 mt-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-background font-sans font-bold text-base rounded-full hover:bg-secondary transition-all duration-300 shadow-[0_0_30px_rgba(255,107,53,0.3)] hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] hover:scale-105 active:scale-95"
              >
                Découvrir mes projets
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 font-sans font-semibold text-base text-foreground hover:text-primary transition-colors"
              >
                Me contacter
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
