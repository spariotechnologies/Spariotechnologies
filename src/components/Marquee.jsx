import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MOTION_OK } from '../motion.js';
import { Mark } from './Brand.jsx';

const Line = () => <span className="line"><span>Our strategy is simple,</span> <b>but hard to copy</b><Mark /></span>;

export default function Marquee() {
  const scope = useRef(null);
  const loop = useRef(null);
  const [paused, setPaused] = useState(false);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      loop.current = gsap.to('.run', { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
      // Scrolling gives the line a push, then it settles back to its own pace.
      ScrollTrigger.create({
        trigger: scope.current, start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => {
          if (loop.current.paused()) return;
          gsap.timeline({ overwrite: true })
            .to(loop.current, { timeScale: 1 + Math.min(Math.abs(self.getVelocity()) / 500, 4), duration: 0.2, overwrite: true })
            .to(loop.current, { timeScale: 1, duration: 0.9 });
        },
        onToggle: (self) => { if (!scope.current.dataset.paused) loop.current.paused(!self.isActive); },
      });
      return () => { loop.current = null; };
    });
    return () => media.revert();
  }, { scope });

  const toggle = () => {
    setPaused(!paused);
    loop.current?.paused(!paused);
  };

  return (
    <section className="marquee" ref={scope} data-paused={paused || undefined} aria-label="Our strategy">
      <p className="unseen">Our strategy is simple, but hard to copy.</p>
      <div className="run" aria-hidden="true">{[0, 1, 2, 3].map((n) => <Line key={n} />)}</div>
      <button type="button" onClick={toggle} aria-label={paused ? 'Play moving text' : 'Pause moving text'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paused ? 'M8 5v14l11-7z' : 'M8 5v14M16 5v14'} /></svg>
      </button>
    </section>
  );
}
