import React from 'react';
import { ASSETS } from '../../data/siteContent';
import { Footer } from '../../components/layout/Footer';

export const InstructionsPage: React.FC = () => (
  <div id="top" className="page-wrapper">
    <main id="main" className="main-wrapper">
      <section className="sg-section">
        <div className="sg-container">
          <div className="sg-header">
            <div className="spacing" />
            <h1 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Instructions</h1>
            <p className="paragraph">A step by step guide on how to customize this template to reflect your brand. Changes made here will be global.</p>
            <div className="spacing w-variant-12c6fdd3-036e-1afc-a0c5-d1fa04fb085b" />
          </div>
          <div className="sg-content">
            <div id="logo" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Customize Logo</h2>
              <p><strong>Logo SVG</strong> — Edit the Logo SVG component, paste your SVG code, and set width=&quot;100%&quot; height=&quot;100%&quot; fill=&quot;currentColor&quot;.</p>
              <img src={ASSETS.instrReplaceLogoSvg} alt="Screenshot on how to Replace Logo SVG 3" loading="lazy" />
              <p><strong>Logo Image</strong> — Upload a transparent PNG or SVG logo to replace the brand image.</p>
              <img src={ASSETS.instrReplaceLogoImg} alt="Screenshot on how to Replace Logo Image 2" loading="lazy" />
            </div>
            <div id="font" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Customize Font</h2>
              <p>Primary Font: <strong>Instrument Sans</strong> | Secondary Font: <strong>Poiret One</strong></p>
              <img src={ASSETS.instrReplaceFont} alt="Screenshot on how to Replace Font 2" loading="lazy" />
            </div>
            <div id="color" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Customize Color</h2>
              <p>Update Main Color, Accent Color, and Base/Inverse Theme tokens in <code>src/styles/soraya-webflow.css</code>.</p>
              <img src={ASSETS.instrReplaceColor2} alt="Screenshot on how to Replace Color 2" loading="lazy" />
              <img src={ASSETS.instrReplaceColor5} alt="Screenshot on how to Replace Color 5" loading="lazy" />
            </div>
            <div id="icon" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Customize SVG Icon</h2>
              <p>Replace any icon vector path inside <code>src/components/icons/SorayaIcons.tsx</code>.</p>
              <img src={ASSETS.instrCustomizeIcon} alt="Screenshot on how to Customize Icon 3" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      <div className="navbar-wrapper sg">
        <div className="sg-navbar">
          <div className="sg-navbar-container">
            <a href="#logo" className="sg-navbar-link">Logo</a>
            <a href="#font" className="sg-navbar-link">Font</a>
            <a href="#color" className="sg-navbar-link">Color</a>
            <a href="#icon" className="sg-navbar-link">Icon</a>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);
