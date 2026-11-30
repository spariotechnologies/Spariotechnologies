import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function AmbientBackground() {
  const backgroundRef = useRef(null);

  useGSAP(() => {
    const motion = gsap.matchMedia();

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('[data-ambient-shape="primary"]', {
        x: -78,
        y: 52,
        scale: 1.14,
        rotation: 6,
        duration: 11.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to('[data-ambient-shape="secondary"]', {
        x: 72,
        y: -56,
        scale: 1.13,
        rotation: -7,
        duration: 13.5,
        delay: 0.8,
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
