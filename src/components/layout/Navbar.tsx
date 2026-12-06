import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ASSETS, NAV_ITEMS } from '../../data/siteContent';

interface NavbarProps { embedded?: boolean; }

export const Navbar: React.FC<NavbarProps> = ({ embedded = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isFirstRender = useRef(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!line1Ref.current || !line2Ref.current) return;

    tlRef.current?.kill();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (menuOpen) {
        gsap.set(line1Ref.current, { yPercent: 0, opacity: 0 });
        gsap.set(line2Ref.current, { yPercent: 0, width: '100%' });
      } else {
        gsap.set(line1Ref.current, { yPercent: -200, opacity: 1 });
        gsap.set(line2Ref.current, { yPercent: 200, width: '70%' });
      }
      return;
    }

    const tl = gsap.timeline();
    tlRef.current = tl;

    if (menuOpen) {
      tl.to(line1Ref.current, { yPercent: 0, opacity: 0, duration: 0.25, ease: 'power3.out' }, 0)
        .to(line2Ref.current, { yPercent: 0, width: '100%', duration: 0.25, ease: 'power3.out' }, 0);
    } else {
      tl.to(line1Ref.current, { yPercent: -200, opacity: 1, duration: 0.25, ease: 'power3.out' }, 0)
        .to(line2Ref.current, { yPercent: 200, width: '70%', duration: 0.25, ease: 'power3.out' }, 0);
    }

    return () => {
      tl.kill();
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    if (panelRef.current) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        gsap.set(panelRef.current, { opacity: 1, y: 0 });
      } else {
        gsap.fromTo(panelRef.current, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' });
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    navigate(href);
  };

  return (
    <div className="navbar-wrapper">
      <div className={embedded ? '' : 'appear _1'}>
        <div className="navbar w-nav">
          <div className="navbar-container">
            <Link to="/" className="brand-logo w-inline-block" id="w-node-e43e9e4b-26d6-6d81-153b-f1ef2a83891f-2a83891d" onClick={() => setMenuOpen(false)}>
              <div className="logo-wrapper w-variant-b07fb8e8-af73-2e97-3dd1-c4f884ab68d6">
                <img src={ASSETS.logoColor} alt="Soraya logo" className="logo" />
              </div>
            </Link>
            <div className="navbar-button-group" id="w-node-e43e9e4b-26d6-6d81-153b-f1ef2a83892c-2a83891d">
              <button
                ref={buttonRef}
                type="button"
                className={`navbar-menu-button w-nav-button ${menuOpen ? 'w--open' : ''}`}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="primary-navigation-panel"
              >
                <div className="hamburger-icon">
                  <div ref={line1Ref} className="hamburger-line _1" />
                  <div ref={line2Ref} className="hamburger-line _2" />
                </div>
              </button>
            </div>
          </div>

          {menuOpen && createPortal(
            <div className="navbar-backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />,
            document.body
          )}

          {menuOpen && (
            <div id="primary-navigation-panel" ref={panelRef} className="navbar-dropdown-panel padding-global">
              <nav className="navbar-menu" aria-label="Primary navigation">
                <div className="navbar-menu-layout" style={{ width: '100%' }}>
                  {NAV_ITEMS.map((item) => (
                    <a key={item.label} href={item.href} className="navbar-link w-inline-block" onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}>
                      <div className="image-wrapper">
                        <div className="image-wrapper w-variant-b54ce067-bf20-ac62-5887-481c51a7fe3b">
                          <img src={item.image} alt={item.alt} className="background-image" loading="lazy" />
                        </div>
                      </div>
                      <p>{item.label}</p>
                    </a>
                  ))}
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
