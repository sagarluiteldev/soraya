import React from 'react';
import { AMENITY_CATEGORIES, AMENITY_HIGHLIGHTS } from '../../data/siteContent';
import { AmenityIconKey } from '../../types';
import { Eyebrow } from '../common/Eyebrow';
import { Button } from '../common/Button';
import { AddOnServicesIcon, BathroomsIcon, BedroomsIcon, EntertainmentIcon, HousekeepingIcon, KitchenDiningIcon, LocationAccessIcon, SmartHomeIcon } from '../icons/SorayaIcons';

const renderAmenityIcon = (key: AmenityIconKey) => {
  switch (key) {
    case 'bedrooms': return <BedroomsIcon />;
    case 'bathrooms': return <BathroomsIcon />;
    case 'smartHome': return <SmartHomeIcon />;
    case 'entertainment': return <EntertainmentIcon />;
    case 'kitchenDining': return <KitchenDiningIcon />;
    case 'housekeeping': return <HousekeepingIcon />;
    case 'locationAccess': return <LocationAccessIcon />;
    case 'addOnServices': return <AddOnServicesIcon />;
  }
};

export const AmenitiesSection: React.FC = () => (
  <section id="amenities" className="section">
    <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
    <div className="padding-global">
      <div className="container w-variant-2bbd4196-9741-9100-ccbc-dd75ea49d914">
        <div className="amenities-layout">
          <div className="amenities-header" data-anim="stagger-group" data-start="top 75%">
            <div className="appear _1"><Eyebrow label="Amenities" /></div>
            <div className="appear _2"><h2 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Thoughtful luxury<br />in every corner</h2></div>
            <div className="appear _3"><Button variant="primary" label="Book now" href="https://www.airbnb.com/" external /></div>
          </div>

          <div className="amenities-feature-group" data-anim="stagger-group" data-start="top 70%">
            {AMENITY_HIGHLIGHTS.map((item, idx) => (
              <div key={item.id} className={`amenities-feature appear _${(idx % 6) + 1}`}>
                <div className="amenities-image"><img src={item.image} alt={item.alt} className="background-image" loading="lazy" /></div>
                <div className="amenities-text"><p className="paragraph">{item.title}</p></div>
              </div>
            ))}
          </div>

          <div className="amenities-item-group" data-anim="stagger-group" data-start="top 75%">
            {AMENITY_CATEGORIES.map((category, idx) => (
              <div key={category.id} className={`amenities-item appear _${Math.min(idx + 1, 6)}`}>
                <div className="amenities-item-row">
                  <div className="icon w-variant-3b606970-d43c-35a7-cb6b-0bef16a842a0">{renderAmenityIcon(category.icon)}</div>
                  <p className="paragraph">{category.title}</p>
                </div>
                <div className="amenities-rich-text"><ul>{category.leftItems.map((li) => <li key={li}>{li}</li>)}</ul></div>
                <div className="amenities-rich-text"><ul>{category.rightItems.map((li) => <li key={li}>{li}</li>)}</ul></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="spacing w-variant-867b383b-189e-f88f-753c-483b592edc99" />
  </section>
);
