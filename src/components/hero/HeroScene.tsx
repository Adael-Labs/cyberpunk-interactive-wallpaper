
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { CityBackground } from './CityBackground';
import { Foreground } from './Foreground';
import { Atmosphere } from './Atmosphere';

import { animateBillboard } from '../../animations/billboardAnimation';

import '../../styles/hero.css';
import { Rain } from './Rain';

gsap.registerPlugin(useGSAP);

export function HeroScene() {
  const sceneRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const scene = sceneRef.current;

    if (!scene) return;

    if (window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches) return;

    animateBillboard();

    gsap.set('.city-background', {
      scale: 1.04,
    });

    const cityX = gsap.quickTo('.city-background', 'x', {
      duration: 1.8,
      ease: 'power3.out',
    });

    const cityY = gsap.quickTo('.city-background', 'y', {
      duration: 1.8,
      ease: 'power3.out',
    });

    const foregroundX = gsap.quickTo('.hero-foreground', 'x', {
      duration: 1.4,
      ease: 'power3.out',
    });

    const foregroundY = gsap.quickTo('.hero-foreground', 'y', {
      duration: 1.4,
      ease: 'power3.out',
    });

    const handleMouseMove = (event: MouseEvent) => {
      const rect = scene.getBoundingClientRect();

      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      cityX(x * -12);
      cityY(y * -8);

      foregroundX(x * 20);
      foregroundY(y * 10);
    };

    const handleMouseLeave = () => {
      cityX(0);
      cityY(0);
      foregroundX(0);
      foregroundY(0);
    };

    scene.addEventListener('mousemove', handleMouseMove);
    scene.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      scene.removeEventListener('mousemove', handleMouseMove);
      scene.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, { scope: sceneRef });

  return (
    <section
      ref={sceneRef}
      className="hero-scene"
      aria-label="Night City Live Wallpaper"
    >
      <div className="hero-stage">
        <CityBackground />
        <Atmosphere />
        <Foreground />
        <Rain />
      </div>
    </section>
  );
}
