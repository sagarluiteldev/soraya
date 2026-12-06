import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { PlusIcon } from '../icons/SorayaIcons';

interface AccordionProps { question: string; answer: string; }

export const Accordion: React.FC<AccordionProps> = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (contentRef.current) gsap.to(contentRef.current, { height: next ? 'auto' : 0, duration: 0.5, ease: 'power3.out' });
    if (iconRef.current) gsap.to(iconRef.current, { rotate: next ? 45 : 0, duration: 0.5, ease: 'power3.out' });
  };

  return (
    <div className="accordion" data-anim="self-appear" style={{ width: '100%' }}>
      <button type="button" className="accordion-trigger" onClick={toggle} aria-expanded={open}>
        <span>{question}</span>
        <div ref={iconRef} className="accordion-icon icon w-variant-0ae8a41e-633b-bcbb-6dea-1b5bb9590c34"><PlusIcon /></div>
      </button>
      <div ref={contentRef} className="accordion-target" style={{ height: 0 }}>
        <div className="accordion-layout"><p>{answer}</p></div>
      </div>
    </div>
  );
};
