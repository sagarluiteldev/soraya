import React, { useEffect } from 'react';
import { GalleryPhoto } from '../../types';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ photos, currentIndex, onClose, onChangeIndex }) => {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  if (currentIndex === null) return null;
  const active = photos[currentIndex];

  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-counter">{currentIndex + 1} / {photos.length}</div>
      <button type="button" className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close lightbox">✕</button>
      <button type="button" className="lightbox-btn lightbox-prev" onClick={(e) => { e.stopPropagation(); onChangeIndex((currentIndex - 1 + photos.length) % photos.length); }} aria-label="Previous image">‹</button>
      <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
        <img src={active.src} alt={active.alt} />
        <p className="lightbox-caption">{active.alt}</p>
      </div>
      <button type="button" className="lightbox-btn lightbox-next" onClick={(e) => { e.stopPropagation(); onChangeIndex((currentIndex + 1) % photos.length); }} aria-label="Next image">›</button>
    </div>
  );
};
