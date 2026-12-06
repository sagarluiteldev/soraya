import React from 'react';
import { FEATURE_CARDS } from '../../data/siteContent';
import { Eyebrow } from '../common/Eyebrow';

export const FeaturesSection: React.FC = () => (
  <section id="features" className="section w-variant-eb91386e-fa71-33dc-89c1-b211346b6d49">
    <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
    <div className="padding-global">
      <div className="container w-variant-e1876fd5-dcff-e5aa-351c-7f40e4e0a0ac">
        <div className="features-layout">
          <div className="features-header" data-anim="stagger-group" data-start="top 75%">
            <div className="appear _1"><Eyebrow label="features" /></div>
            <div className="appear _2">
              <div className="wrapper w-variant-23e71fd1-8bdc-3b77-1cd0-1c7aa86a45ad">
                <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Where stillness meets comfort</h2>
              </div>
            </div>
          </div>
          <div className="features-content" data-anim="stagger-group" data-start="top 70%">
            {FEATURE_CARDS.map((card, index) => (
              <div key={card.id} className={`features-item appear _${index + 1}`} data-anim="parallax-wrap">
                <div className="features-image">
                  <img src={card.image} alt={card.alt} className="background-image parallax" loading="lazy" />
                </div>
                <div className="wrapper"><p className="paragraph">{card.caption}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
  </section>
);
