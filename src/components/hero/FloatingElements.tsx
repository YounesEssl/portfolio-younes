'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function FloatingElements() {
  const elementsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementsRef.current) return;

    const isMobile = window.innerWidth < 768;
    const elements = elementsRef.current.querySelectorAll('.floating-element');

    // Sur mobile, animations plus subtiles et moins d'éléments visibles
    const entranceTl = gsap.timeline({
      delay: isMobile ? 1 : 0.8,
    });

    // Animation d'entrée
    entranceTl.fromTo(
      elements,
      {
        scale: 0,
        opacity: 0,
        rotation: -45,
      },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: isMobile ? 0.6 : 0.8,
        stagger: {
          amount: isMobile ? 0.8 : 1.2,
          from: 'random',
        },
        ease: 'back.out(1.5)',
      }
    );

    // Animations flottantes individuelles (plus subtiles sur mobile)
    elements.forEach((element, index) => {
      const movement = isMobile ? 15 : 30;
      const rotationRange = isMobile ? 8 : 15;

      gsap.to(element, {
        y: `${gsap.utils.random(-movement, movement)}`,
        x: `${gsap.utils.random(-movement * 0.7, movement * 0.7)}`,
        rotation: gsap.utils.random(-rotationRange, rotationRange),
        duration: gsap.utils.random(isMobile ? 4 : 3, isMobile ? 6 : 5),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2 + index * 0.1,
      });
    });
  }, []);

  return (
    <div ref={elementsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Petit cercle en haut à gauche */}
      <div className="floating-element hidden lg:block absolute top-[20%] left-[8%] w-12 md:w-16 h-12 md:h-16 border-3 md:border-4 border-secondary/30 md:border-secondary/40 rounded-full" />

      {/* Grand cercle près de la photo */}
      <div className="floating-element absolute top-[15%] md:top-[18%] lg:top-[12%] right-[15%] lg:right-[12%] w-20 md:w-28 lg:w-36 h-20 md:h-28 lg:h-36 border-3 md:border-4 lg:border-[5px] border-primary/40 md:border-primary/50 rounded-full" />

      {/* Carré arrondi à droite - caché sur mobile et tablette */}
      <div className="floating-element hidden xl:block absolute top-[35%] right-[8%] w-20 h-20 border-4 border-accent/40 rounded-2xl rotate-12" />

      {/* Triangle stylisé en bas à gauche - positionné plus bas */}
      <div className="floating-element hidden lg:block absolute bottom-[35%] md:bottom-[32%] left-[12%] w-0 h-0 border-l-[24px] md:border-l-[30px] border-l-transparent border-r-[24px] md:border-r-[30px] border-r-transparent border-b-[42px] md:border-b-[52px] border-b-primary/30 md:border-b-primary/40" />

      {/* Forme organique près de la photo - caché sur tablette aussi */}
      <div className="floating-element hidden xl:block absolute top-[55%] right-[5%] w-44 h-44 border-[5px] border-accent/50 rounded-[30%_70%_70%_30%/30%_30%_70%_70%]" />

      {/* Petit cercle plein à droite - positionné plus haut */}
      <div className="floating-element hidden md:block absolute top-[72%] md:top-[70%] lg:top-[75%] right-[12%] w-8 md:w-10 lg:w-12 h-8 md:h-10 lg:h-12 bg-accent/20 md:bg-accent/30 rounded-full" />

      {/* Rectangle horizontal en haut à droite */}
      <div className="floating-element hidden lg:block absolute top-[12%] right-[30%] w-20 md:w-24 h-2 md:h-3 bg-primary/30 md:bg-primary/40 rounded-full" />

      {/* Forme organique à gauche - caché sur tablette */}
      <div className="floating-element hidden xl:block absolute top-[45%] left-[5%] w-14 md:w-16 h-14 md:h-16 bg-secondary/20 md:bg-secondary/30 rounded-[30%_70%_70%_30%/30%_30%_70%_70%]" />
    </div>
  );
}
