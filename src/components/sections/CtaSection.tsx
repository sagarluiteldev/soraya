import React from 'react';
import { ASSETS } from '../../data/siteContent';
import { Button } from '../common/Button';

export const CtaSection: React.FC = () => (
  <section className="section">
    <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
    <div className="padding-global w-variant-f939357a-f85d-3f1a-615a-6821b8a40f49">
      <div className="container">
        <div className="cta-layout">
          <div className="cta-content" data-anim="parallax-wrap">
            <div className="cta-bg">
              <img src={ASSETS.ctaImage} alt="Luxurious infinity pool overlooking the ocean with a modern lounge area, surrounded by lush greenery and clear blue skies." className="background-image parallax" loading="lazy" />
              <div className="cta-overlay" />
            </div>
            <div className="cta-header" data-anim="stagger-group" data-start="top 80%">
              <div className="appear _1"><h2 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Your Bali escape begins here</h2></div>
              <div className="appear _2"><p className="paragraph">Stay at Soraya and experience the quiet rhythm of island living.</p></div>
              <div className="appear _3" style={{ marginTop: '0.75rem' }}><Button variant="primary" label="Book now" href="https://www.airbnb.com/" external /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
  </section>
);
