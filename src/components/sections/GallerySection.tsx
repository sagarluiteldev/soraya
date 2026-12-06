import React, { useState } from 'react';
import { GALLERY_PHOTOS } from '../../data/siteContent';
import { Eyebrow } from '../common/Eyebrow';
import { Lightbox } from '../common/Lightbox';

export const GallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="section w-variant-eb91386e-fa71-33dc-89c1-b211346b6d49">
      <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
      <div className="padding-global">
        <div className="container w-variant-2bbd4196-9741-9100-ccbc-dd75ea49d914">
          <div className="gallery-layout">
            <div className="gallery-header" data-anim="stagger-group" data-start="top 75%">
              <div className="appear _1"><Eyebrow label="Gallery" /></div>
              <div className="appear _2"><h2 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Discover every<br />corner of Soraya</h2></div>
            </div>
            <div className="gallery-content">
              <div className="gallery-mansory">
                {GALLERY_PHOTOS.map((photo, index) => (
                  <a key={photo.id} href="#gallery" className="gallery-image w-inline-block" data-anim="gallery-item" onClick={(e) => { e.preventDefault(); setLightboxIndex(index); }}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
      <Lightbox photos={GALLERY_PHOTOS} currentIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} onChangeIndex={(next) => setLightboxIndex(next)} />
    </section>
  );
};
