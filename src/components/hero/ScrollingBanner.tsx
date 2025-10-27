'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function ScrollingBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bannerRef.current) return;

    const isMobile = window.innerWidth < 768;
    const banner = bannerRef.current;
    const bannerParent = banner.parentElement as HTMLElement;
    const content = banner.querySelector('.banner-content') as HTMLElement;

    if (!content) return;

    // Animation d'entrée : la bannière monte depuis le bas
    gsap.fromTo(
      bannerParent,
      {
        y: isMobile ? 60 : 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: isMobile ? 0.8 : 1,
        ease: 'power3.out',
        delay: isMobile ? 1.5 : 1.8,
      }
    );

    // Clone le contenu pour un effet de loop infini
    const clone = content.cloneNode(true) as HTMLElement;
    banner.appendChild(clone);

    // Animation de défilement - vitesse adaptée à l'écran
    gsap.to([content, clone], {
      x: '-100%',
      duration: isMobile ? 15 : 20, // Plus rapide sur mobile pour compenser
      repeat: -1,
      ease: 'none',
      delay: isMobile ? 2.3 : 2.8,
    });
  }, []);

  const skills = [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'GSAP',
    'Tailwind CSS',
    'MongoDB',
    'PostgreSQL',
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-20
                    py-3 sm:py-4 md:py-4 lg:py-5
                    border-t border-primary/15 sm:border-t-2 sm:border-primary/20
                    bg-gradient-to-r from-background via-accent/5 to-background
                    backdrop-blur-md overflow-hidden
                    shadow-md sm:shadow-lg">
      <div ref={bannerRef} className="flex whitespace-nowrap">
        <div className="banner-content flex items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 pr-6 sm:pr-8 md:pr-10 lg:pr-12">
          {skills.map((skill, index) => (
            <div key={index} className="flex items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12">
              <span className="text-sm sm:text-base md:text-lg lg:text-xl
                             font-heading font-bold
                             text-foreground/80 sm:text-foreground/90
                             tracking-wide">
                {skill}
              </span>
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-2.5 md:h-2.5 lg:w-3 lg:h-3
                             rounded-full bg-primary animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
