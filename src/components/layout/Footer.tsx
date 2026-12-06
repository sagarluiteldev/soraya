import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../data/siteContent';
import { Button } from '../common/Button';
import { FacebookIcon, InstagramIcon, SorayaLogoSvg, TiktokIcon, XTwitterIcon, YoutubeIcon } from '../icons/SorayaIcons';

export const Footer: React.FC = () => (
  <div className="footer-wrapper">
    <footer id="footer" className="footer w-variant-632f0b3f-5860-795d-3732-e344e1fd0646 padding-global">
      <div className="spacing w-variant-e7d09a33-f165-cbae-8f31-a261dad2ed30" />
      <div className="footer-container">
        <div id="w-node-_7fc4eccb-3d1a-5ed9-0a24-9aa7fe9a1e3a-e1fd063f" className="footer-brand">
          <Link to="/" id="w-node-_010ec613-699a-2455-0319-f204ad73c1b6-e1fd063f" className="brand-logo w-inline-block">
            <div className="logo-wrapper w-variant-af393e84-79ee-236c-fd4c-cc9203d554f8">
              <div className="logo"><SorayaLogoSvg /></div>
            </div>
          </Link>
          <div className="footer-contact">
            <div className="wrapper"><p className="paragraph">Uluwatu, Bali, Indonesia.</p></div>
            <Button variant="tertiary" label="+62 812 3456 7890" href="tel:+6281234567890" reverse icon="phone" />
            <Button variant="tertiary" label="stay@sorayabali.com" href="mailto:stay@sorayabali.com" reverse icon="mail" />
            <div className="footer-social-group">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="footer-social w-inline-block" aria-label="Facebook"><div className="icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34"><FacebookIcon /></div></a>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer" className="footer-social w-inline-block" aria-label="X"><div className="icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34"><XTwitterIcon /></div></a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="footer-social w-inline-block" aria-label="YouTube"><div className="icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34"><YoutubeIcon /></div></a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" className="footer-social w-inline-block" aria-label="TikTok"><div className="icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34"><TiktokIcon /></div></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="footer-social w-inline-block" aria-label="Instagram"><div className="icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34"><InstagramIcon /></div></a>
            </div>
          </div>
        </div>

        <div className="footer-content top">
          <div className="footer-location">
            <img src={ASSETS.mapImage} alt="Map showing zoomed-in Uluwatu and Bingin area in Bali, Indonesia with landmarks including Bingin Beach, Padang Padang Beach, Pecatu Ridge, Labuansait, and Soraya Villa." className="background-image" loading="lazy" />
          </div>
          <div className="footer-menu">
            <div className="footer-link-group">
              <div className="wrapper w-variant-38e54dcb-12d9-8098-4cf0-25c37ad64b10"><p>Section</p></div>
              <Link to="/#features" className="footer-link">Features</Link>
              <Link to="/#about" className="footer-link">About</Link>
              <Link to="/#amenities" className="footer-link">Amenities</Link>
              <Link to="/#gallery" className="footer-link">Gallery</Link>
              <Link to="/#reviews" className="footer-link">Reviews</Link>
              <Link to="/#faqs" className="footer-link">FAQs</Link>
            </div>
            <div className="footer-link-group">
              <div className="wrapper w-variant-38e54dcb-12d9-8098-4cf0-25c37ad64b10"><p>Template</p></div>
              <Link to="/template-info/style-guide" className="footer-link">Style Guide</Link>
              <Link to="/template-info/instructions" className="footer-link">Instructions</Link>
              <Link to="/template-info/components" className="footer-link">Components</Link>
              <Link to="/template-info/changelog" className="footer-link">Changelog</Link>
              <Link to="/template-info/licenses" className="footer-link">Licenses</Link>
            </div>
            <div className="footer-link-group">
              <div className="wrapper w-variant-38e54dcb-12d9-8098-4cf0-25c37ad64b10"><p>Utility</p></div>
              <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
              <Link to="/404" className="footer-link">404</Link>
              <Link to="/401" className="footer-link">Password</Link>
            </div>
          </div>
        </div>

        <div className="footer-content bottom">
          <div className="footer-legal-group"><div>© 2026 Soraya Villa Bali. All rights reserved.</div></div>
        </div>
      </div>
      <div className="spacing w-variant-5d3bb0d6-3529-d41e-d94e-922a21550623" />
    </footer>
  </div>
);
