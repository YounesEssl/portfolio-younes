'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BentoProject from './BentoProject';
import { projects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalProjects = projects.length;

  // GSAP Scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initialiser les éléments à leur état visible
      gsap.set([headerRef.current, carouselRef.current], { clearProps: 'all' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        }
      });

      // Animation du header
      tl.from(headerRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'all'
      });

      // Animation du carrousel
      tl.from(carouselRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'all'
      }, '-=0.5');

    }, sectionRef);

    return () => {
      ctx.revert();
      gsap.set([headerRef.current, carouselRef.current], { clearProps: 'all' });
    };
  }, []);

  // Navigation functions
  const goToNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % totalProjects);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, totalProjects]);

  const goToPrevious = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, totalProjects]);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrevious]);

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-16 md:py-20 overflow-hidden bg-background"
    >
      {/* Background decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-secondary/10 to-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tl from-primary/10 to-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div ref={headerRef} className="text-center mb-8 md:mb-12">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-mono font-medium text-primary">Projets</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4 leading-tight">
            Projets <span className="relative inline-block">
              <span className="relative z-10 text-primary">sélectionnés</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/20 -rotate-1" />
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm md:text-base text-foreground/70 max-w-2xl mx-auto">
            Une sélection de mes réalisations récentes, projets personnels et collaborations professionnelles
          </p>
        </div>

        {/* Carousel Container */}
        <div ref={carouselRef} className="relative">

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            disabled={isTransitioning}
            className="absolute left-0 top-[40%] -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border-2 border-foreground/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed group -translate-x-1/2 md:-translate-x-4 shadow-lg"
            aria-label="Projet précédent"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transform group-hover:-translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={goToNext}
            disabled={isTransitioning}
            className="absolute right-0 top-[40%] -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border-2 border-foreground/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed group translate-x-1/2 md:translate-x-4 shadow-lg"
            aria-label="Projet suivant"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transform group-hover:translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Carousel Content */}
          <div
            ref={containerRef}
            className="overflow-hidden rounded-3xl"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="w-full flex-shrink-0"
                >
                  <BentoProject project={project} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-6 md:mt-8 space-y-3">
            {/* Indicators */}
            <div className="flex justify-center items-center gap-2 md:gap-3">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  disabled={isTransitioning}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? 'w-10 md:w-12 h-2.5 bg-primary'
                      : 'w-2.5 h-2.5 bg-foreground/20 hover:bg-foreground/40'
                  } disabled:cursor-not-allowed`}
                  aria-label={`Aller au projet ${index + 1}`}
                  aria-current={index === currentIndex ? 'true' : 'false'}
                />
              ))}
            </div>

            {/* Project Counter */}
            <div className="text-center">
              <span className="text-sm font-mono text-foreground/50">
                <span className="text-primary font-bold text-base">{currentIndex + 1}</span>
                {' '}/{' '}
                <span className="text-foreground/70">{totalProjects}</span>
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
