import React from 'react';
import { FAQ_ITEMS } from '../../data/siteContent';
import { Eyebrow } from '../common/Eyebrow';
import { Accordion } from '../common/Accordion';

export const FaqSection: React.FC = () => (
  <section id="faqs" className="section">
    <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
    <div className="padding-global">
      <div className="container w-variant-2bbd4196-9741-9100-ccbc-dd75ea49d914">
        <div className="faq-layout">
          <div className="faq-header" data-anim="stagger-group" data-start="top 75%">
            <div className="appear _1"><Eyebrow label="FAQ" /></div>
            <div className="appear _2"><h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Frequently asked<br />questions</h2></div>
          </div>
          <div className="faq-group" id="w-node-_6173d179-c151-e1c7-5270-a37a047cf863-047cf85a">
            {FAQ_ITEMS.map((item) => (<Accordion key={item.id} question={item.question} answer={item.answer} />))}
          </div>
        </div>
      </div>
    </div>
    <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
  </section>
);
