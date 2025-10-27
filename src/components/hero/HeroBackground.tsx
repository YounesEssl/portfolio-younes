'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function HeroBackground() {
  const shape1Ref = useRef<HTMLDivElement>(null);
  const shape2Ref = useRef<HTMLDivElement>(null);
  const shape3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    // Timeline d'entrée pour toutes les formes
    const entranceTimeline = gsap.timeline({
      defaults: { ease: 'power2.out' }
    });

    // Animation d'entrée coordonnée : les formes apparaissent progressivement
    entranceTimeline
      .fromTo(
        [shape1Ref.current, shape2Ref.current, shape3Ref.current],
        {
          scale: 0.8,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: isMobile ? 1 : 1.5,
          stagger: 0.2,
          ease: 'power3.out',
        }
      );

    // Animations en boucle - réduites sur mobile pour performance
    if (!isMobile) {
      // Rotation lente et continue pour shape1
      gsap.to(shape1Ref.current, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
        delay: 1.5,
      });

      // Rotation inverse pour shape2
      gsap.to(shape2Ref.current, {
        rotation: -360,
        duration: 25,
        repeat: -1,
        ease: 'none',
        delay: 1.7,
      });
    }

    // Mouvement flottant pour shape3 (simplifié sur mobile)
    gsap.to(shape3Ref.current, {
      y: isMobile ? 15 : 30,
      x: isMobile ? 10 : 20,
      duration: isMobile ? 5 : 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.9,
    });
  }, []);

  return (
    <>
      {/* Shape 1 - responsive sizes and positioning */}
      <div
        ref={shape1Ref}
        className="absolute top-16 sm:top-20 md:top-24 lg:top-20 right-[5%] sm:right-[8%] md:right-[10%]
                   w-[280px] h-[280px]
                   sm:w-[350px] sm:h-[350px]
                   md:w-[400px] md:h-[400px]
                   lg:w-[500px] lg:h-[500px]
                   bg-gradient-to-br from-primary/12 to-secondary/12
                   sm:from-primary/15 sm:to-secondary/15
                   md:from-primary/18 md:to-secondary/18
                   lg:from-primary/20 lg:to-secondary/20
                   rounded-[40%_60%_70%_30%/40%_50%_60%_50%]
                   blur-2xl sm:blur-3xl"
      />

      {/* Shape 2 - responsive sizes and positioning */}
      <div
        ref={shape2Ref}
        className="absolute bottom-16 sm:bottom-20 md:bottom-24 lg:bottom-20 left-[0%] sm:left-[3%] md:left-[5%]
                   w-[300px] h-[300px]
                   sm:w-[420px] sm:h-[420px]
                   md:w-[500px] md:h-[500px]
                   lg:w-[600px] lg:h-[600px]
                   bg-gradient-to-tr from-accent/12 to-primary/6
                   sm:from-accent/15 sm:to-primary/8
                   md:from-accent/18 md:to-primary/9
                   lg:from-accent/20 lg:to-primary/10
                   rounded-[60%_40%_30%_70%/60%_30%_70%_40%]
                   blur-2xl sm:blur-3xl"
      />

      {/* Shape 3 - responsive sizes */}
      <div
        ref={shape3Ref}
        className="absolute top-[40%] md:top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2
                   w-[220px] h-[220px]
                   sm:w-[300px] sm:h-[300px]
                   md:w-[350px] md:h-[350px]
                   lg:w-[400px] lg:h-[400px]
                   bg-secondary/6 sm:bg-secondary/8 md:bg-secondary/9 lg:bg-secondary/10
                   rounded-[50%_50%_50%_50%/60%_60%_40%_40%]
                   blur-xl sm:blur-2xl"
      />
    </>
  );
}
