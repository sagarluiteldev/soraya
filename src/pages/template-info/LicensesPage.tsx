import React from 'react';
import { Footer } from '../../components/layout/Footer';

export const LicensesPage: React.FC = () => (
  <div id="top" className="page-wrapper">
    <main id="main" className="main-wrapper">
      <section className="sg-section">
        <div className="sg-container">
          <div className="sg-header">
            <div className="spacing" />
            <div className="wrapper w-variant-9b976da1-7f04-ce7e-5443-23c02de775a0">
              <h1 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Licenses</h1>
            </div>
            <p className="paragraph">All graphical assets in this template are licensed for personal and commercial use. If you&apos;d like to use a specific asset, please check the license below.</p>
            <div className="spacing w-variant-12c6fdd3-036e-1afc-a0c5-d1fa04fb085b" />
          </div>
          <div className="sg-content">
            <div className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Images</h2>
              <div>
                <p><strong>unsplash.com</strong></p>
                <p>Unsplash grants you an irrevocable, nonexclusive, worldwide copyright license to download, copy, modify, distribute, perform, and use images from Unsplash for free, including for commercial purposes.</p>
                <p><a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash ↗︎</a></p>
              </div>
              <div>
                <p><strong>lummi.ai</strong></p>
                <p>Use any image from Lummi for personal or commercial projects—no limits.</p>
                <p><a href="https://www.lummi.ai/license" target="_blank" rel="noopener noreferrer">Lummi ↗︎</a></p>
              </div>
            </div>
            <div className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Fonts</h2>
              <p><strong>fonts.google.com</strong></p>
              <p>These fonts are licensed under the Open Font License.</p>
              <div className="button-group">
                <a href="https://fonts.google.com/specimen/Poiret+One/license" target="_blank" rel="noopener noreferrer">Poiret One ↗︎</a>
                <a href="https://fonts.google.com/specimen/Instrument+Sans/license" target="_blank" rel="noopener noreferrer">Instrument Sans ↗︎</a>
              </div>
            </div>
            <div className="sg-item">
              <h2 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79">Icons</h2>
              <div>
                <p><strong>remixicon.com</strong></p>
                <p>RemixIcon is licensed based on the <a href="https://github.com/Remix-Design/remixicon/blob/master/License" target="_blank" rel="noopener noreferrer">Apache License</a>.</p>
                <p><a href="http://remixicon.com/license" target="_blank" rel="noopener noreferrer">Remix Icon ↗︎</a></p>
              </div>
              <div>
                <p><strong>lucide.dev</strong></p>
                <p>Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted.</p>
                <p><a href="https://lucide.dev/license" target="_blank" rel="noopener noreferrer">Lucide ↗︎</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
