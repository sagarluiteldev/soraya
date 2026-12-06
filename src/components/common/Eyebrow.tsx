import React from 'react';
import { ASSETS } from '../../data/siteContent';

interface EyebrowProps { label: string; muted?: boolean; }

export const Eyebrow: React.FC<EyebrowProps> = ({ label, muted = false }) => (
  <div className={`eyebrow ${muted ? 'w-variant-66428d76-7aad-e73b-3fa4-ec69478d927e' : ''}`}>
    <div className="icon w-variant-d3b2a5c1-089d-f90a-3b4b-8f7919149488">
      <img src={ASSETS.eyebrowIcon} alt="icon" className="icon-image" loading="lazy" />
    </div>
    <div className="wrapper"><p className="paragraph">{label}</p></div>
  </div>
);
