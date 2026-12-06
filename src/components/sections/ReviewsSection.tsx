import React from 'react';
import { GUEST_REVIEWS } from '../../data/siteContent';
import { Eyebrow } from '../common/Eyebrow';
import { Button } from '../common/Button';
import { StarIcon } from '../icons/SorayaIcons';

export const ReviewsSection: React.FC = () => (
  <section id="reviews" className="section">
    <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
    <div className="padding-global">
      <div className="container">
        <div className="review-layout">
          <div className="review-header" data-anim="stagger-group" data-start="top 75%">
            <div className="appear _1"><Eyebrow label="Reviews" /></div>
            <div className="appear _2"><h2 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">What our guests<br />are saying</h2></div>
          </div>
          <div className="review-card-group">
            {GUEST_REVIEWS.map((review) => (
              <div key={review.id} className="review-card" data-anim="self-appear">
                <div className="review-star">
                  {Array.from({ length: 5 }).map((_, i) => (<div key={i} className="icon _14px"><StarIcon /></div>))}
                </div>
                <p className="paragraph">{review.quote}</p>
                <div className="avatar">
                  <div className="avatar-image"><img src={review.avatar} alt={review.name} className="background-image" loading="lazy" /></div>
                  <div className="avatar-content">
                    <p className="avatar-name">{review.name}</p>
                    <p className="avatar-description">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="review-more" data-anim="stagger-group" data-start="top 85%">
            <div className="appear _1"><Button variant="tertiary" label="More reviews" href="https://www.airbnb.com/" external /></div>
          </div>
        </div>
      </div>
    </div>
    <div className="spacing w-variant-211e0957-5ef3-d808-eb2a-49a9c3c90476" />
  </section>
);
