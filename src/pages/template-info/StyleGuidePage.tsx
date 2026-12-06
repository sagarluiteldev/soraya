import React from 'react';
import { ACCENT_COLOR_SWATCHES, ASSETS, MAIN_COLOR_SWATCHES } from '../../data/siteContent';
import { SorayaLogoSvg } from '../../components/icons/SorayaIcons';
import { Button } from '../../components/common/Button';
import { Footer } from '../../components/layout/Footer';

export const StyleGuidePage: React.FC = () => (
  <div id="top" className="page-wrapper">
    <main id="main" className="main-wrapper">
      <section className="sg-section">
        <div className="sg-container">
          <div className="sg-header">
            <div className="spacing" />
            <h1 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Style Guide</h1>
            <p className="paragraph">This style guide contains styles and elements that are used throughout the website. Changes made here will be applied globally.</p>
            <div className="spacing w-variant-12c6fdd3-036e-1afc-a0c5-d1fa04fb085b" />
          </div>
          <div className="sg-content">
            <div id="brand" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Brand Logo</h2>
              <div className="sg-item-group">
                <div className="sg-item">
                  <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Logo Image</div>
                  <div className="logo-wrapper w-variant-af393e84-79ee-236c-fd4c-cc9203d554f8"><img src={ASSETS.logoColor} alt="Soraya logo" className="logo" /></div>
                </div>
                <div className="sg-item">
                  <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Logo SVG</div>
                  <div className="logo-wrapper w-variant-af393e84-79ee-236c-fd4c-cc9203d554f8"><SorayaLogoSvg /></div>
                </div>
              </div>
            </div>
            <div id="typography" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Typography</h2>
              <div className="sg-item-group">
                <div className="sg-item"><div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Primary Font</div><p className="font-family-primary" style={{ fontSize: '2rem' }}>Instrument Sans</p></div>
                <div className="sg-item"><div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Secondary Font</div><h2 className="font-family-secondary">Poiret One</h2></div>
              </div>
              <div className="sg-item">
                <div className="tag w-variant-b2536fd6-2080-cbc1-af5f-35f125be43e6">Headings</div>
                <h1>Heading 1 — Lorem ipsum dolor sit amet</h1>
                <h2>Heading 2 — Lorem ipsum dolor sit amet</h2>
                <h3>Heading 3 — Lorem ipsum dolor sit amet</h3>
                <h4>Heading 4 — Lorem ipsum dolor sit amet</h4>
                <h5>Heading 5 — Lorem ipsum dolor sit amet</h5>
                <h6>Heading 6 — Lorem ipsum dolor sit amet</h6>
              </div>
              <div className="sg-item">
                <div className="tag w-variant-b2536fd6-2080-cbc1-af5f-35f125be43e6">HTML Tags</div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                <blockquote>Lorem ipsum dolor sit amet, consectetur adipiscing elit varius enim in eros.</blockquote>
              </div>
            </div>
            <div id="color" className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Color</h2>
              <div className="sg-item">
                <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Main Color</div>
                <div className="sg-swatch-grid">
                  {MAIN_COLOR_SWATCHES.map((s) => (
                    <div key={s.step} className="sg-swatch">
                      <div className="sg-swatch-color" style={{ backgroundColor: s.hex }} />
                      <div className="sg-swatch-meta"><span>{s.step}</span><span>{s.hex}</span></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sg-item">
                <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Accent Color</div>
                <div className="sg-swatch-grid">
                  {ACCENT_COLOR_SWATCHES.map((s) => (
                    <div key={s.step} className="sg-swatch">
                      <div className="sg-swatch-color" style={{ backgroundColor: s.hex }} />
                      <div className="sg-swatch-meta"><span>{s.step}</span><span>{s.hex}</span></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sg-item-group">
                <div className="sg-item theme-base" style={{ padding: '2rem', border: '1px solid var(--_theme---background-3)' }}>
                  <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Theme Base</div>
                  <h4>Card heading lorem ipsum dolor</h4>
                  <p>Custom paragraph component</p>
                  <div className="button-group">
                    <Button variant="primary" label="Primary Button" href="#color" />
                    <Button variant="secondary" label="Secondary Button" href="#color" icon="none" />
                    <Button variant="tertiary" label="Tertiary Button" href="#color" />
                  </div>
                </div>
                <div className="sg-item theme-inverse" style={{ padding: '2rem', backgroundColor: 'var(--_theme---background-1)', color: 'var(--_theme---text-1)' }}>
                  <div className="tag w-variant-99f339fd-e64b-04f3-e074-153f5a4ae06b">Theme Inverse</div>
                  <h4>Card heading lorem ipsum dolor</h4>
                  <p>Custom paragraph component</p>
                  <div className="button-group">
                    <Button variant="primary" label="Primary Button" href="#color" />
                    <Button variant="secondary" label="Secondary Button" href="#color" icon="none" />
                    <Button variant="tertiary" label="Tertiary Button" href="#color" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="navbar-wrapper sg">
        <div className="sg-navbar">
          <div className="sg-navbar-container">
            <a href="#brand" className="sg-navbar-link">Brand</a>
            <a href="#typography" className="sg-navbar-link">Typography</a>
            <a href="#color" className="sg-navbar-link">Color</a>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);
