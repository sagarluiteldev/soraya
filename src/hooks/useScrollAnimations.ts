import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(scopeRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!scopeRef.current) return;

    let refreshTimer: number | undefined;
    const cleanupListeners: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      gsap.utils.toArray<HTMLElement>("[data-anim='hero-door']").forEach((container) => {
        const overlay = container.querySelector<HTMLElement>('.background-overlay');
        if (!overlay) return;
        if (prefersReducedMotion) {
          gsap.set(overlay, { xPercent: 60, width: '200%', rotateY: -95, opacity: 0 });
          return;
        }
        gsap.set(overlay, { xPercent: 50, width: '200%', rotateY: 0, transformPerspective: 4800 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: container, start: 'top 95%', once: true },
        });
        tl.to(overlay, { rotateY: -95, duration: 2.4, ease: 'power2.inOut' }, 0)
          .to(overlay, { xPercent: 60, duration: 0.4, ease: 'power2.inOut' }, 2.0);
      });

      gsap.utils.toArray<HTMLElement>('.sunlight-window').forEach((el) => {
        gsap.set(el, { width: '80%', height: '100%', opacity: 0.3, yPercent: -50, skewY: -10 });
        const loopTl = gsap.timeline({ repeat: -1, paused: true });
        loopTl
          .to(el, { width: '25%', opacity: 1, yPercent: -25, skewY: -25, duration: 60, ease: 'power1.out' })
          .to(el, { width: '80%', opacity: 0.3, yPercent: -50, skewY: -10, duration: 60, ease: 'power1.in' });
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => loopTl.play(),
          onEnterBack: () => loopTl.play(),
          onLeave: () => loopTl.pause(),
          onLeaveBack: () => loopTl.pause(),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='stagger-group']").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('.appear');
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: '1rem' });
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'expo.inOut',
          clearProps: 'transform',
          scrollTrigger: { trigger: group, start: group.dataset.start || 'top 80%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='self-appear']").forEach((el) => {
        if (prefersReducedMotion) {
          gsap.set(el, { opacity: 1, y: 0 });
          return;
        }
        gsap.set(el, { opacity: 0, y: '1rem' });
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });

      const galleryItems = gsap.utils.toArray<HTMLElement>("[data-anim='gallery-item']");
      if (galleryItems.length) {
        if (prefersReducedMotion) {
          gsap.set(galleryItems, { opacity: 1, y: 0, scale: 1 });
        } else {
          gsap.set(galleryItems, { opacity: 0, y: 28, scale: 0.98 });
          ScrollTrigger.batch(galleryItems, {
            start: 'top 88%',
            once: true,
            onEnter: (batch) => {
              const sorted = [...batch].sort((a, b) => {
                const rectA = a.getBoundingClientRect();
                const rectB = b.getBoundingClientRect();
                const rowDiff = Math.round(rectA.top / 48) - Math.round(rectB.top / 48);
                return rowDiff !== 0 ? rowDiff : rectA.left - rectB.left;
              });
              gsap.to(sorted, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.9,
                stagger: 0.14,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            },
          });

          const scheduleRefresh = () => {
            window.clearTimeout(refreshTimer);
            refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
          };
          galleryItems.forEach((item) => {
            const img = item.querySelector('img');
            if (img && !img.complete) {
              img.addEventListener('load', scheduleRefresh, { once: true });
              cleanupListeners.push(() => img.removeEventListener('load', scheduleRefresh));
            }
          });
        }
      }

      gsap.utils.toArray<HTMLElement>("[data-anim='image-reveal']").forEach((container) => {
        const img = container.querySelector<HTMLElement>('.background-image');
        const overlay = container.querySelector<HTMLElement>('.background-overlay');
        if (img) gsap.set(img, { opacity: 0, scale: 0.95 });
        if (overlay) gsap.set(overlay, { width: '100%', height: '100%' });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: container, start: 'top 65%', once: true },
        });
        if (img) {
          tl.to(img, { opacity: 1, duration: 1, ease: 'sine.inOut' }, 0)
            .to(img, { scale: 1, duration: 0.5, ease: 'sine.inOut' }, 0);
        }
        if (overlay) {
          tl.to(overlay, { height: '0%', duration: 0.5, ease: 'sine.inOut' }, 0);
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='parallax-wrap']").forEach((wrap) => {
        const img = wrap.querySelector<HTMLElement>('.background-image.parallax');
        if (!img) return;
        gsap.fromTo(
          img,
          { y: '0svh' },
          {
            y: '10svh',
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top center', end: 'bottom top', scrub: 0.6 },
          }
        );
      });
    }, scopeRef);

    return () => {
      window.clearTimeout(refreshTimer);
      cleanupListeners.forEach((fn) => fn());
      ctx.revert();
    };
  }, [scopeRef]);
}
