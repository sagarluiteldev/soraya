import React, { useRef, useState } from 'react';
import { ASSETS } from '../data/siteContent';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import { Eyebrow } from '../components/common/Eyebrow';
import { SunlightWindow } from '../components/common/SunlightWindow';

export const PasswordPage: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  useScrollAnimations(scopeRef);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(true);
  };

  return (
    <div className="utility-page-layout" ref={scopeRef} data-anim="hero-door">
      <SunlightWindow />
      <div id="w-node-c435d475-3958-de07-87dd-da342cdcc517-ccecad3d" className="utility-page-image">
        <img src={ASSETS.passwordImage} alt="Minimalist entryway with a light wooden door, beige stone steps, and a potted plant." className="background-image" />
        <div className="background-overlay" />
      </div>
      <div id="w-node-b4f8740b-6508-ecf1-1e7b-a44dffa7cc84-ccecad3d" className="utility-page-header" data-anim="stagger-group" data-start="top 95%">
        <div className="appear _1"><Eyebrow label="401" /></div>
        <h3 className="heading w-variant-80c82ebd-53b3-a631-7d35-820762c47e79 appear _2">Protected Page</h3>
      </div>
      <div id="w-node-_684fb963cdb6910b4f8e98ad00000000000b-ccecad3d" className="global-form-block w-password-page" style={{ width: '100%' }}>
        <form onSubmit={handleSubmit} className="global-form align-x-center w-password-page">
          <div className="global-form-item">
            <label htmlFor="pass" className="w-password-page">Password</label>
            <input id="pass" type="password" value={password} onChange={(e) => { setPassword(e.target.value); if (error) setError(false); }} placeholder="Enter your password" className="global-form-input w-password-page" required />
          </div>
          <button type="submit" className="button-primary is-form"><div className="button-text">Submit</div></button>
          {error && (
            <div id="w-node-_684fb963cdb6910b4f8e98ad000000000014-ccecad3d" className="global-error-message w-password-page w-form-fail">
              <div>Incorrect password. Please try again.</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
