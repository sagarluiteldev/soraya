import React from 'react';
import { Footer } from '../../components/layout/Footer';

export const ChangelogPage: React.FC = () => (
  <div id="top" className="page-wrapper">
    <main id="main" className="main-wrapper">
      <section id="components" className="sg-section">
        <div className="sg-container">
          <div className="sg-header">
            <div className="spacing" />
            <div className="wrapper w-variant-9b976da1-7f04-ce7e-5443-23c02de775a0">
              <h1 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Changelog</h1>
            </div>
            <p className="paragraph">Track all updates, features, and fixes here.</p>
            <div className="spacing w-variant-12c6fdd3-036e-1afc-a0c5-d1fa04fb085b" />
          </div>
          <div className="sg-content">
            <div className="tag w-variant-b2536fd6-2080-cbc1-af5f-35f125be43e6"><p className="paragraph">version 1.0</p></div>
            <div className="sg-item"><p className="paragraph">The template has been released!</p></div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
