
import cityBase from '../../assets/cyberpunk/city-base.webp';

import { Billboard } from './Billboard';
import { CityAdvertisement } from './CityAdvertisement';
import { RebeccaBillboard } from './RebeccaBillboard';

export function CityBackground() {
  return (
    <div className="city-background" aria-hidden="true">
      <img
        className="city-image"
        src={cityBase}
        alt=""
        draggable={false}
        fetchPriority="high"
      />

      <Billboard />
      <RebeccaBillboard />
      <CityAdvertisement />
    </div>
  );
}
