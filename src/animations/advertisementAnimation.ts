
import gsap from 'gsap';

export function animateAdvertisement(screen: HTMLElement) {
  const slides = Array.from(
    screen.querySelectorAll<HTMLElement>(
      '.advertisement-slide'
    )
  );

  const signal = screen.querySelector('.advertisement-signal');
  const noise = screen.querySelector('.advertisement-noise');
  const distortion = screen.querySelector('.advertisement-distortion');
  const images = screen.querySelector('.advertisement-images');

  if (
    !slides.length ||
    !signal ||
    !noise ||
    !distortion ||
    !images
  ) return;

  gsap.set(slides, { opacity: 0 });
  gsap.set(slides[0], { opacity: 1 });

  gsap.set([signal, noise, distortion], {
    opacity: 0,
  });

  // Respetar las preferencias de accesibilidad.
  if (
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) return;

  const timeline = gsap.timeline({
    repeat: -1,
  });

  slides.forEach((current, index) => {
    const next = slides[(index + 1) % slides.length];

    // 01 — Transmisión estable.
    timeline.to(current, {
      opacity: 1,
      duration: 6,
      ease: 'none',
    });

    // 02 — Comienza la interferencia.
    timeline.to(distortion, {
      opacity: 0.65,
      duration: 0.2,
    });

    timeline.to(images, {
      x: -5,
      skewX: 3,
      filter: 'contrast(1.6) saturate(0.4)',
      duration: 0.18,
    }, '<');

    timeline.to(noise, {
      opacity: 0.55,
      duration: 0.25,
    }, '<');

    // 03 — Pérdida de señal.
    timeline.to(current, {
      opacity: 0,
      duration: 0.18,
    });

    timeline.to(signal, {
      opacity: 1,
      duration: 0.2,
    }, '<');

    timeline.to(distortion, {
      opacity: 0.1,
      duration: 0.25,
    });

    // 04 — Pantalla sin señal.
    timeline.to(signal, {
      opacity: 1,
      duration: 0.9,
    });

    // 05 — Intento de recuperación.
    timeline.to(distortion, {
      opacity: 0.6,
      duration: 0.2,
    });

    timeline.to(signal, {
      opacity: 0,
      duration: 0.2,
    });

    timeline.set(images, {
      x: 4,
      skewX: -3,
    });

    // 06 — Aparece la nueva publicidad.
    timeline.fromTo(next, {
      opacity: 0,
      clipPath: 'inset(35% 0 40% 0)',
    }, {
      opacity: 1,
      clipPath: 'inset(0% 0 0% 0)',
      duration: 0.4,
      ease: 'power2.out',
    });

    // 07 — Estabilización de la transmisión.
    timeline.to(images, {
      x: 0,
      skewX: 0,
      filter: 'none',
      duration: 0.35,
    }, '<');

    timeline.to([noise, distortion], {
      opacity: 0,
      duration: 0.35,
    }, '<');
  });

  return timeline;
}

