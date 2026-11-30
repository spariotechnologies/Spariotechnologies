import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function AmbientBackground() {
  const backgroundRef = useRef(null);

  useGSAP(() => {
    const motion = gsap.matchMedia();

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('[data-ambient-shape="primary"]', {
        x: -30,
        y: 24,
        scale: 1.06,
        rotation: 4,
        duration: 24,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to('[data-ambient-shape="secondary"]', {
        x: 26,
        y: -22,
        scale: 1.08,
        rotation: -5,
        duration: 29,
        delay: 1.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    });

    return () => motion.revert();
  }, { scope: backgroundRef });

  return <div className="ambient-background" ref={backgroundRef} aria-hidden="true">
    <div className="ambient-background-shape ambient-background-shape-primary" data-ambient-shape="primary" />
    <div className="ambient-background-shape ambient-background-shape-secondary" data-ambient-shape="secondary" />
  </div>;
}
