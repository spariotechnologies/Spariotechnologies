import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

// Text is never hidden while it waits for an animation: only drawings move.
// If this file fails to run, every page is still complete.
export function usePageMotion(scope) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      gsap.utils.toArray('[data-draw]').forEach((svg) => {
        const lines = svg.querySelectorAll('path, rect, circle, ellipse, line');
        gsap.from(lines, {
          drawSVG: '0%', duration: 1.1, stagger: { amount: 0.7 }, ease: 'power2.inOut',
          scrollTrigger: { trigger: svg, start: 'top 82%', once: true },
        });
      });
      gsap.utils.toArray('[data-track]').forEach((track) => {
        gsap.fromTo(track, { '--done': 0 }, {
          '--done': 1, ease: 'none',
          scrollTrigger: { trigger: track, start: 'top 75%', end: 'bottom 55%', scrub: 0.4 },
        });
      });
      gsap.utils.toArray('[data-sector]').forEach((svg) => {
        const wires = svg.querySelectorAll('[data-line]');
        const arrive = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 85%', once: true } })
          .from(svg.querySelectorAll('[data-pop]'), { scale: 0.6, opacity: 0, transformOrigin: '50% 60%', duration: 0.6, stagger: 0.12, ease: 'back.out(1.7)' });
        if (wires.length) arrive.from(wires, { drawSVG: '0%', duration: 0.8, stagger: 0.12, ease: 'power2.inOut' }, 0.35);
      });
      gsap.utils.toArray('[data-grow]').forEach((card) => {
        gsap.fromTo(card, { scaleX: 0.96 }, {
          scaleX: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 60%', scrub: 0.4 },
        });
      });
      gsap.utils.toArray('[data-pipeline]').forEach((board) => {
        const card = board.querySelector('.moving');
        const travel = () => board.querySelector('.lane:nth-child(4)').offsetLeft - board.querySelector('.lane').offsetLeft;
        const run = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: { trigger: board, start: 'top 70%', end: 'bottom 45%', scrub: 0.5, invalidateOnRefresh: true },
        });
        [1, 2, 3].forEach((n) => run.to(card, { x: () => (travel() * n) / 3 }, '+=0.35'));
      });
    });
    // Wide screens: the line draws itself down the page, and each drawing moves as the tip reaches it.
    media.add(`${MOTION_OK} and (min-width: 701px)`, () => {
      gsap.utils.toArray('.path').forEach((svg) => {
        const line = svg.querySelector('.line');
        const length = line.getTotalLength();
        const points = Array.from({ length: 401 }, (_, n) => line.getPointAtLength((length * n) / 400));
        const { width, height } = svg.viewBox.baseVal;
        const stages = [...svg.parentElement.querySelectorAll('.stage')].map((stage) => {
          const x = (parseFloat(stage.style.getPropertyValue('--x')) / 100) * width;
          const y = (parseFloat(stage.style.getPropertyValue('--y')) / 100) * height;
          const gaps = points.map((p) => Math.hypot(p.x - x, p.y - y));
          return [stage, gaps.indexOf(Math.min(...gaps)) / 400];
        });
        const draw = gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: { trigger: svg, start: 'top 38%', end: 'bottom 72%', scrub: 0.5 },
          onUpdate: () => stages.forEach(([stage, at]) => stage.classList.toggle('on', draw.progress() >= at - 0.01)),
        })
          .fromTo(line, { drawSVG: '0%' }, { drawSVG: '100%' }, 0)
          .fromTo(svg.querySelector('.tip'), { opacity: 1 }, { opacity: 1, motionPath: { path: line } }, 0);
      });
    });
    media.add(`${MOTION_OK} and (max-width: 700px)`, () => {
      gsap.utils.toArray('.stage').forEach((stage) => {
        ScrollTrigger.create({ trigger: stage, start: 'top 62%', end: 'max', toggleClass: 'on' });
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, { scope });
}
