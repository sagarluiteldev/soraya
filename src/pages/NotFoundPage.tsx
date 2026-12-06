import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/siteContent';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import { Eyebrow } from '../components/common/Eyebrow';
import { Button } from '../components/common/Button';
import { SunlightWindow } from '../components/common/SunlightWindow';
import { Footer } from '../components/layout/Footer';

export const NotFoundPage: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement>(null);
  useScrollAnimations(scopeRef);

  return (
    <div id="top" className="page-wrapper" ref={scopeRef}>
      <main id="main" className="main-wrapper">
        <section className="section">
          <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
          <div className="padding-global w-variant-f939357a-f85d-3f1a-615a-6821b8a40f49">
            <div className="container">
              <div className="_404-layout" data-anim="hero-door">
                <SunlightWindow />
                <div className="utility-page-image">
                  <img src={ASSETS.notFoundImage} alt="Minimalist concrete architecture with sharp lines against a pale sky." className="background-image" />
                  <div className="background-overlay" />
                </div>
                <div className="_404-content" data-anim="stagger-group" data-start="top 95%">
                  <Link to="/" className="brand-logo appear _1 w-inline-block">
                    <div className="logo-wrapper w-variant-b07fb8e8-af73-2e97-3dd1-c4f884ab68d6"><img src={ASSETS.logoColor} alt="Soraya logo" className="logo" /></div>
                  </Link>
                  <div className="_404-header appear _2">
                    <Eyebrow label="404" />
                    <h2 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Page not found</h2>
                  </div>
                  <div className="_404-cta appear _3">
                    <p className="paragraph">It seems this part of Soraya doesn’t exist yet. Let’s guide you back to something beautiful.</p>
                    <Button variant="tertiary" label="Back to Home" to="/" reverse icon="arrowLeft" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
        </section>
      </main>
      <Footer />
    </div>
  );
};
