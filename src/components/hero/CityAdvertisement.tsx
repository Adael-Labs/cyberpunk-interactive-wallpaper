
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import ad1 from '../../assets/cyberpunk/ad-lucy-1.webp';
import ad2 from '../../assets/cyberpunk/ad-lucy-2.webp';
import ad3 from '../../assets/cyberpunk/ad-lucy-3.webp';

import {
  animateAdvertisement
} from '../../animations/advertisementAnimation';

gsap.registerPlugin(useGSAP);

const advertisements = [ad1, ad2, ad3];

export function CityAdvertisement() {
  const screenRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!screenRef.current) return;

    animateAdvertisement(screenRef.current);
  }, {
    scope: screenRef,
  });

  return (
    <svg
      className="city-advertisement-layer"
      viewBox="0 0 1672 941"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <foreignObject width="1672" height="941">

        <div
          ref={screenRef}
          className="city-advertisement"
        >

          {/* PUBLICIDADES */}

          <div className="advertisement-images">
            {advertisements.map((image) => (
              <div
                key={image}
                className="advertisement-slide"
              >
                <img
                  src={image}
                  alt=""
                  draggable={false}
                />
              </div>
            ))}
          </div>

          {/* PÉRDIDA DE SEÑAL */}

          <div className="advertisement-signal">
            <span>NO SIGNAL</span>
          </div>

          {/* INTERFERENCIAS */}

          <div className="advertisement-noise" />

          <div className="advertisement-distortion" />

          {/* TEXTURAS DE PANTALLA */}

          <div className="advertisement-tint" />

          <div className="advertisement-scanlines" />

          <div className="advertisement-pixels" />

          <div className="advertisement-light" />

          <div className="advertisement-sweep" />

        </div>

      </foreignObject>
    </svg>
  );
}
