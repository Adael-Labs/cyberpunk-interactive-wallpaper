
import gsap from 'gsap';

export function animateBillboard() {
  const timeline = gsap.timeline({
    defaults: {
      ease: 'power2.out',
    },
  });

  timeline.set('.billboard-screen', {
    opacity: 0,
  });

  timeline.set('.billboard-portrait', {
    opacity: 0,
  });

  timeline.set([
    '.billboard-header',
    '.billboard-status',
    '.billboard-content h2',
    '.billboard-content p',
    '.billboard-line',
  ], {
    opacity: 0,
    y: 12,
  });

  // Encendido de la pantalla
  timeline.to('.billboard-screen', {
    opacity: 0.95,
    duration: 0.1,
    delay: 0.5,
  });

  // Interferencia digital
  timeline.to('.billboard-screen', {
    opacity: 0.2,
    duration: 0.07,
    repeat: 5,
    yoyo: true,
  });

  timeline.to('.billboard-screen', {
    opacity: 0.92,
    duration: 0.2,
  });

  // Aparición del retrato
  timeline.to('.billboard-portrait', {
    opacity: 1,
    duration: 0.8,
  });

  // Identificación profesional
  timeline.to([
    '.billboard-header',
    '.billboard-status',
    '.billboard-content h2',
    '.billboard-content p',
    '.billboard-line',
  ], {
    opacity: 1,
    y: 0,
    duration: 0.45,
    stagger: 0.12,
  }, '-=0.3');

  return timeline;
}
