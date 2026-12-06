import React from 'react';
import { ASSETS } from '../../data/siteContent';
import { Eyebrow } from '../common/Eyebrow';

export const AboutSection: React.FC = () => (
  <section id="about" className="section">
    <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
    <div className="padding-global w-variant-f939357a-f85d-3f1a-615a-6821b8a40f49">
      <div className="container">
        <div className="about-layout" data-anim="image-reveal">
          <div className="about-image" data-anim="parallax-wrap">
            <img src={ASSETS.aboutImage} alt="Tranquil living room with large glass doors opening to a lush tropical garden, vibrant plants, and cozy natural-light seating." className="background-image parallax" loading="lazy" />
            <div className="background-overlay" />
          </div>
          <div className="about-content" data-anim="stagger-group" data-start="top 65%">
            <div className="appear _1"><Eyebrow label="About" muted /></div>
            <div className="about-card appear _2">
              <div className="wrapper w-variant-0728ea2d-319c-a6e9-4538-ad2af752e559">
                <div className="wrapper w-variant-e407d9c6-e0d0-3264-53cf-aeb524479a22"><p className="paragraph">Welcome to Soraya.</p></div>
              </div>
              <div className="wrapper">
                <p className="paragraph">
                  I shaped Soraya as a quiet coastal sanctuary — a place where warm minimalism and
                  Bali’s natural beauty live in effortless harmony. What began as our family’s island
                  retreat is now a private haven for guests who cherish calm, space, and
                  understated luxury.
                </p>
              </div>
              <div className="spacing w-variant-f75c3399-e086-e2d7-7e87-f616cf503e60" />
              <div className="avatar">
                <div className="avatar-image"><img src={ASSETS.elenaAvatar} alt="Nadia" className="background-image" loading="lazy" /></div>
                <div className="avatar-content">
                  <p className="avatar-name">Nadia</p>
                  <p className="avatar-description">your host @ Soraya</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
  </section>
);
