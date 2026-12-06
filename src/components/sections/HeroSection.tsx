import React from 'react';
import { ASSETS } from '../../data/siteContent';
import { Navbar } from '../layout/Navbar';
import { Eyebrow } from '../common/Eyebrow';
import { Button } from '../common/Button';
import { SunlightWindow } from '../common/SunlightWindow';
import { StarIcon } from '../icons/SorayaIcons';

export const HeroSection: React.FC = () => (
  <section className="section">
    <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
    <div className="padding-global w-variant-f939357a-f85d-3f1a-615a-6821b8a40f49">
      <div className="container">
        <div className="hero-layout" data-anim="hero-door">
          <SunlightWindow />
          <div className="hero-image" id="w-node-b6e8b3eb-2176-955b-41b5-c1321ed23c85-1ed23c81" data-anim="parallax-wrap">
            <img src={ASSETS.heroImage} srcSet={ASSETS.heroImageSrcSet} sizes="(max-width: 767px) 100vw, 50vw" alt="Modern villa with infinity pool, glass walls, and tropical greenery." className="background-image parallax" />
            <div className="background-overlay" />
          </div>
          <div className="hero-content" id="w-node-b6e8b3eb-2176-955b-41b5-c1321ed23c84-1ed23c81" data-anim="stagger-group" data-start="top 95%">
            <Navbar />
            <div className="hero-header">
              <div className="hero-heading appear _2">
                <Eyebrow label="Welcome to" muted />
                <div className="wrapper"><h1 className="heading w-variant-b234854f-04e5-0b8b-0a4c-330bdd4251c3">Your private retreat</h1></div>
              </div>
              <div className="hero-cta appear _3">
                <div className="hero-subhead"><p className="paragraph">A private luxury villa in Bali where calm architecture meets effortless tranquility.</p></div>
                <div className="hero-cta-divider hide-tablet" />
                <div className="stats-item">
                  <p className="stats-number"><strong>4.97</strong></p>
                  <div className="stats-star">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="icon w-variant-f73f3872-fc8b-7914-1566-ddb3f3ff944e"><StarIcon /></div>
                    ))}
                  </div>
                </div>
                <div className="hero-cta-divider" />
                <div className="stats-item">
                  <p className="stats-number"><strong>84</strong></p>
                  <div className="wrapper w-variant-26f54b9f-6843-d6e4-b46d-b3c6024b4b02">
                    <div className="wrapper w-variant-5f13f3c7-520d-d99e-3470-b400ab3ca791"><p className="paragraph">Reviews</p></div>
                  </div>
                </div>
                <div className="hero-cta-divider hide-mobile" />
                <div className="hero-button-wrap"><Button variant="primary" label="Book now" href="https://www.airbnb.com/" external /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
  </section>
);
