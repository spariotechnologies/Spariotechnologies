import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MOTION_OK } from '../motion.js';
import { markPaths } from './Brand.jsx';

const Website = () => (
  <svg viewBox="0 0 460 310">
    <rect className="white" width="460" height="310" rx="16" />
    <path className="faint" d="M0 16A16 16 0 0 1 16 0H444A16 16 0 0 1 460 16V34H0Z" />
    <g className="mid"><circle cx="20" cy="17" r="4" /><circle cx="34" cy="17" r="4" /><circle cx="48" cy="17" r="4" /></g>
    <g data-part><rect className="blue" x="24" y="52" width="44" height="12" rx="6" /><rect className="mid" x="300" y="54" width="34" height="7" rx="3.5" /><rect className="mid" x="346" y="54" width="34" height="7" rx="3.5" /><rect className="dark" x="392" y="48" width="46" height="19" rx="9.5" /></g>
    <g data-part><rect className="dark" x="24" y="96" width="168" height="18" rx="5" /><rect className="dark" x="24" y="122" width="128" height="18" rx="5" /></g>
    <g data-part><rect className="mid" x="24" y="154" width="150" height="7" rx="3.5" /><rect className="mid" x="24" y="168" width="112" height="7" rx="3.5" /></g>
    <rect data-part className="blue" x="24" y="190" width="80" height="26" rx="13" />
    <g data-part>
      <clipPath id="photo"><rect x="222" y="86" width="216" height="134" rx="10" /></clipPath>
      <g clipPath="url(#photo)">
        <rect fill="#c9ebfb" x="222" y="86" width="216" height="134" /><circle fill="#fff" cx="386" cy="122" r="18" />
        <path fill="#6dbbe4" d="M222 186C262 140 300 146 334 178S402 166 438 142V220H222Z" />
        <path fill="#108ac4" d="M222 206C272 172 318 188 352 202S412 206 438 190V220H222Z" />
      </g>
    </g>
    {[24, 166, 308].map((x) => <g data-part key={x}><rect className="faint" x={x} y="240" width="130" height="50" rx="8" /><circle className="sky" cx={x + 24} cy="265" r="12" /><rect className="mid" x={x + 46} y="256" width="66" height="7" rx="3.5" /><rect className="mid" x={x + 46} y="270" width="42" height="6" rx="3" /></g>)}
  </svg>
);

const Phone = () => (
  <svg viewBox="0 0 190 384">
    <rect className="dark" width="190" height="384" rx="32" /><rect className="white" x="8" y="8" width="174" height="368" rx="25" />
    <rect className="dark" x="68" y="16" width="54" height="13" rx="6.5" />
    <g data-part><rect className="dark" x="24" y="50" width="78" height="12" rx="5" /><circle className="sky" cx="154" cy="56" r="12" /></g>
    <g data-part><rect className="blue" x="22" y="82" width="146" height="88" rx="14" /><rect fill="#fff" x="38" y="100" width="52" height="7" rx="3.5" opacity=".65" /><rect fill="#fff" x="38" y="116" width="92" height="15" rx="5" /><rect className="sky" x="38" y="146" width="40" height="8" rx="4" /></g>
    {[188, 232, 276].map((y) => <g data-part key={y}><rect className="faint" x="22" y={y} width="34" height="34" rx="10" /><rect className="dark" x="68" y={y + 8} width="64" height="7" rx="3.5" /><rect className="mid" x="68" y={y + 21} width="44" height="6" rx="3" /><circle className="sky" cx="158" cy={y + 17} r="4" /></g>)}
    <g data-part><rect className="dark" x="22" y="326" width="146" height="34" rx="17" /><path className="stroke" stroke="#fff" d="m86 343 6 7 13-14" /></g>
  </svg>
);

const Chart = () => (
  <svg viewBox="0 0 280 184">
    <rect className="white" width="280" height="184" rx="16" />
    <text x="20" y="33">Orders</text>
    <path stroke="#dbe0e3" d="M20 156H260" />
    {[38, 56, 46, 74, 64, 98].map((h, i) => <rect data-bar className={i === 5 ? 'blue' : 'sky'} key={h} x={24 + i * 40} y={156 - h} width="26" height={h} rx="5" />)}
  </svg>
);

const Status = () => (
  <svg viewBox="0 0 290 82">
    <rect className="white" width="290" height="82" rx="16" />
    <circle className="blue" cx="42" cy="41" r="20" /><path data-check className="stroke" stroke="#fff" d="m33 41 7 8 12-15" />
    <text x="76" y="37">Website online</text><text className="small" x="76" y="58">Backed up and monitored</text>
  </svg>
);

// Depth sets how far each piece moves with the pointer and the scroll.
const pieces = [['website', Website, 1], ['phone', Phone, 1.7], ['chart', Chart, 2.3], ['status', Status, 2.8]];

export default function Scene() {
  const scope = useRef(null);

  useGSAP(() => {
    const scene = scope.current;
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const mark = scene.querySelector('.emblem');
      const upper = mark.querySelectorAll('path:nth-child(-n+2)');
      const lower = mark.querySelectorAll('path:nth-child(n+4)');
      const beat = () => gsap.timeline()
        .to([upper, lower], { scaleY: 0.45, svgOrigin: '50 42', duration: 0.16, ease: 'power2.in' })
        .to([upper, lower], { scaleY: 1, duration: 0.5, ease: 'back.out(2.2)' });
      const centre = (axis) => (i, el) => {
        const a = scene.getBoundingClientRect();
        const b = el.parentElement.getBoundingClientRect();
        return axis === 'x' ? a.left + a.width / 2 - b.left - b.width / 2 : a.top + a.height / 2 - b.top - b.height / 2;
      };

      const intro = gsap.timeline({ delay: 0.1 })
        .from(mark.children, { drawSVG: '0%', duration: 0.85, stagger: 0.07, ease: 'power2.inOut' })
        .add(beat(), '-=0.1')
        .from('.piece > svg', { x: centre('x'), y: centre('y'), scale: 0.1, rotation: (i) => [-24, 20, 28, -18][i], opacity: 0, duration: 1.15, stagger: 0.09, ease: 'power3.out' }, '-=0.5')
        .from('.website [data-part]', { y: 16, opacity: 0, duration: 0.45, stagger: 0.07, ease: 'power2.out' }, '-=0.85')
        .from('.phone [data-part]', { y: 16, opacity: 0, duration: 0.45, stagger: 0.07, ease: 'power2.out' }, '<0.15')
        .from('[data-bar]', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.6, stagger: 0.07, ease: 'back.out(1.6)' }, '<0.1')
        .from('[data-check]', { drawSVG: '0%', duration: 0.4 }, '-=0.2');
      scene.classList.add('ready');

      gsap.utils.toArray('.piece').forEach((piece) => {
        gsap.to(piece, {
          yPercent: -9 * piece.dataset.depth, ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top 25%', end: 'bottom top', scrub: 0.5 },
        });
      });

      const followers = gsap.utils.toArray('.piece').map((piece) => [
        gsap.quickTo(piece, 'x', { duration: 0.7, ease: 'power3' }), gsap.quickTo(piece, 'y', { duration: 0.7, ease: 'power3' }), Number(piece.dataset.depth),
      ]);
      const move = (event) => {
        if (event.pointerType !== 'mouse') return;
        const box = scene.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        followers.forEach(([toX, toY, depth]) => { toX(x * depth * 14); toY(y * depth * 10); });
      };
      const leave = () => followers.forEach(([toX, toY]) => { toX(0); toY(0); });
      let wings = null;
      const enter = () => { if (!intro.isActive() && !wings?.isActive()) wings = beat(); };
      scene.addEventListener('pointermove', move);
      scene.addEventListener('pointerleave', leave);
      scene.addEventListener('pointerenter', enter);
      return () => {
        wings?.kill();
        scene.removeEventListener('pointermove', move);
        scene.removeEventListener('pointerleave', leave);
        scene.removeEventListener('pointerenter', enter);
      };
    });
    return () => media.revert();
  }, { scope });

  return (
    <div className="scene" ref={scope} role="img" aria-label="Illustration: a website, a phone app, an orders chart and an uptime notice around the Spario mark">
      <svg className="emblem mark" viewBox="0 0 72 84" aria-hidden="true">{markPaths.map((d) => <path d={d} key={d} />)}</svg>
      {pieces.map(([name, Art, depth]) => <div className={`piece ${name}`} data-depth={depth} key={name} aria-hidden="true"><Art /></div>)}
    </div>
  );
}
