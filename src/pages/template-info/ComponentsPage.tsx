import React from 'react';
import { ASSETS } from '../../data/siteContent';
import { Eyebrow } from '../../components/common/Eyebrow';
import { Button } from '../../components/common/Button';
import { CheckCircleIcon, SorayaLogoSvg } from '../../components/icons/SorayaIcons';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';

export const ComponentsPage: React.FC = () => (
  <div id="top" className="page-wrapper">
    <main id="main" className="main-wrapper">
      <section className="sg-section">
        <div className="sg-container">
          <div className="sg-header">
            <div className="spacing" />
            <h1 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Components</h1>
            <p className="paragraph">Keep track on all components here.</p>
            <div className="spacing w-variant-12c6fdd3-036e-1afc-a0c5-d1fa04fb085b" />
          </div>
          <div className="sg-content">
            <div id="global" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Global</h2>
              <p>Global Components are the most basic components meant to be used repeatedly across the site.</p>
              <div className="sg-item-group">
                <div className="sg-item">
                  <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Buttons</div>
                  <div className="button-group">
                    <Button variant="primary" label="Button Text" href="#global" />
                    <Button variant="secondary" label="Button Text" href="#global" icon="none" />
                    <Button variant="tertiary" label="Button Text" href="#global" />
                  </div>
                </div>
                <div className="sg-item">
                  <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Eyebrows &amp; Avatars</div>
                  <Eyebrow label="Eyebrow" />
                  <div className="avatar">
                    <div className="avatar-image"><img src={ASSETS.elenaAvatar} alt="Nadia" className="background-image" /></div>
                    <div className="avatar-content"><p className="avatar-name">Nadia</p><p className="avatar-description">your host @ Soraya</p></div>
                  </div>
                </div>
                <div className="sg-item">
                  <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Brand Logos &amp; Icons</div>
                  <div className="button-group">
                    <div className="logo-wrapper w-variant-b07fb8e8-af73-2e97-3dd1-c4f884ab68d6"><SorayaLogoSvg /></div>
                    <div className="icon w-variant-883c3af5-50c8-08e5-ab15-a527ab889c89"><CheckCircleIcon /></div>
                  </div>
                </div>
              </div>
            </div>
            <div id="content" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Content</h2>
              <p>Content Components combine multiple Global Components for dedicated page sections.</p>
              <div style={{ padding: '1.5rem', border: '1px solid var(--_theme---background-3)' }}><Navbar embedded /></div>
            </div>
          </div>
        </div>
      </section>
      <div className="navbar-wrapper sg">
        <div className="sg-navbar">
          <div className="sg-navbar-container">
            <a href="#global" className="sg-navbar-link">Global</a>
            <a href="#content" className="sg-navbar-link">Content</a>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);
