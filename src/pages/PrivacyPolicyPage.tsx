import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/siteContent';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import { Footer } from '../components/layout/Footer';

export const PrivacyPolicyPage: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement>(null);
  useScrollAnimations(scopeRef);

  return (
    <div id="top" className="page-wrapper" ref={scopeRef}>
      <main id="main" className="main-wrapper">
        <section className="section">
          <div className="spacing w-variant-8b59d02b-b488-2320-3e31-d710db48b5c1" />
          <div className="padding-global">
            <div className="container w-variant-aa86934c-ec4f-3c58-e263-744a9f4b6c70">
              <div className="legal-layout">
                <div className="legal-header">
                  <Link to="/" id="w-node-_1695dc6a-b282-0d1a-5f4b-a85a1c306eca-c7576ef1" className="brand-logo w-inline-block">
                    <div className="logo-wrapper w-variant-b07fb8e8-af73-2e97-3dd1-c4f884ab68d6">
                      <img src={ASSETS.logoColor} alt="Soraya logo" className="logo" />
                    </div>
                  </Link>
                  <div className="legal-heading">
                    <h1 className="heading w-variant-ab99ad01-5370-d02e-d7e6-d5746b42453a">Privacy Policy</h1>
                    <p className="paragraph">Update: 9 November, 2025</p>
                  </div>
                </div>
                <div id="w-node-_94a12256-724b-4f5c-3561-4240c7576ef3-c7576ef1" className="legal-image" data-anim="parallax-wrap">
                  <img src={ASSETS.legalImage} alt="Minimalist concrete wall with soft shadows and natural light." className="background-image parallax" />
                </div>
                <div id="w-node-_94a12256-724b-4f5c-3561-4240c7576ef6-c7576ef1" className="legal-content">
                  <div className="rich-text">
                    <h2>Legal heading h2 lorem ipsum</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur pulvinar magna nec orci ultricies vulputate. Donec non metus convallis, consectetur nunc in, varius est. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
                    <p>Nunc pretium dolor eros, tempus pellentesque urna auctor vitae. In imperdiet erat dui, in vestibulum metus malesuada sit amet. Nullam vitae gravida nisl, id ultrices est. Integer scelerisque metus vel scelerisque pretium. Vestibulum sed finibus lacus.</p>
                    <p>Mauris ac augue nec diam sodales dictum. Phasellus accumsan sem sed massa ultricies eleifend. Vestibulum eget elit accumsan, tristique tellus eu, vulputate magna. Curabitur tempus quis urna eget ornare. Phasellus at nisl hendrerit, vulputate tellus non, rhoncus mi. Praesent tempus enim elementum nisl auctor condimentum</p>
                    <h3>Legal heading h3 lorem ipsum</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur pulvinar magna nec orci ultricies vulputate. Donec non metus convallis, consectetur nunc in, varius est. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
                    <h4>Legal heading h4 lorem ipsum</h4>
                    <ul><li>Item A</li><li>Item B</li><li>Item C</li></ul>
                    <h3>Legal heading h3 lorem ipsum</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur pulvinar magna nec orci ultricies vulputate. Donec non metus convallis, consectetur nunc in, varius est. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
                    <h4>Legal heading h4 lorem ipsum</h4>
                    <ul><li>Item A</li><li>Item B</li><li>Item C</li></ul>
                    <h2>Legal heading h2 lorem ipsum</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur pulvinar magna nec orci ultricies vulputate. Donec non metus convallis, consectetur nunc in, varius est. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
                    <p>Nunc pretium dolor eros, tempus pellentesque urna auctor vitae. In imperdiet erat dui, in vestibulum metus malesuada sit amet. Nullam vitae gravida nisl, id ultrices est. Integer scelerisque metus vel scelerisque pretium. Vestibulum sed finibus lacus.</p>
                    <p>Mauris ac augue nec diam sodales dictum. Phasellus accumsan sem sed massa ultricies eleifend. Vestibulum eget elit accumsan, tristique tellus eu, vulputate magna. Curabitur tempus quis urna eget ornare. Phasellus at nisl hendrerit, vulputate tellus non, rhoncus mi. Praesent tempus enim elementum nisl auctor condimentum.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="spacing" />
        </section>
      </main>
      <Footer />
    </div>
  );
};
