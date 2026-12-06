import React, { useRef } from 'react';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import { HeroSection } from '../components/sections/HeroSection';
import { FeaturesSection } from '../components/sections/FeaturesSection';
import { AboutSection } from '../components/sections/AboutSection';
import { AmenitiesSection } from '../components/sections/AmenitiesSection';
import { GallerySection } from '../components/sections/GallerySection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaSection } from '../components/sections/CtaSection';
import { Footer } from '../components/layout/Footer';

export const HomePage: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement>(null);
  useScrollAnimations(scopeRef);

  return (
    <div id="top" className="page-wrapper" ref={scopeRef}>
      <main id="main" className="main-wrapper">
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <AmenitiesSection />
        <GallerySection />
        <ReviewsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};
