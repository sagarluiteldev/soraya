import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeftIcon, ArrowUpRightIcon, MailIcon, PhoneIcon } from '../icons/SorayaIcons';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary';
  label: string;
  href?: string;
  to?: string;
  external?: boolean;
  reverse?: boolean;
  icon?: 'arrowUpRight' | 'arrowLeft' | 'phone' | 'mail' | 'none';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  label,
  href,
  to,
  external = false,
  reverse = false,
  icon = 'arrowUpRight',
  className = '',
}) => {
  const bgRef = useRef<HTMLDivElement>(null);
  const iconTrackRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (bgRef.current) gsap.to(bgRef.current, { yPercent: 0, skewY: 0, duration: 0.3, ease: 'power3.out' });
    if (iconTrackRef.current) gsap.to(iconTrackRef.current, { xPercent: 50, yPercent: -50, duration: 0.3, ease: 'power3.out' });
  };

  const handleMouseLeave = () => {
    if (bgRef.current) gsap.to(bgRef.current, { yPercent: 200, skewY: -7, duration: 0.3, ease: 'power3.out' });
    if (iconTrackRef.current) gsap.to(iconTrackRef.current, { xPercent: 0, yPercent: 0, duration: 0.3, ease: 'power3.out' });
  };

  const renderIcon = () => {
    switch (icon) {
      case 'arrowLeft': return <ArrowLeftIcon />;
      case 'phone': return <PhoneIcon />;
      case 'mail': return <MailIcon />;
      default: return <ArrowUpRightIcon />;
    }
  };

  const content = (
    <>
      {variant === 'primary' && <div ref={bgRef} className="button-bg" />}
      <div className="button-text">{label}</div>
      {icon !== 'none' && (
        <div className="button-icon-wrap">
          <div ref={iconTrackRef} className="button-icon">
            <div className="spacing-clean" />
            <div className="icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34">{renderIcon()}</div>
            <div className="icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34">{renderIcon()}</div>
          </div>
        </div>
      )}
    </>
  );

  const reverseCls = reverse ? 'w-variant-1e2d33ef-34db-02da-8a93-dbc06b46b722' : '';
  const classes = `button-${variant} ${reverseCls} w-inline-block ${className}`.trim();

  if (to) {
    return <Link to={to} className={classes} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>{content}</Link>;
  }

  return (
    <a href={href || '#'} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={classes} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {content}
    </a>
  );
};
