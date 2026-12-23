import { steps } from '../content.js';
import { Link } from '../router.jsx';

const road = 'M880 -40C880 150 1080 130 1080 330C1080 500 360 430 360 600C360 760 1000 690 1000 850C1000 960 860 1010 760 985C660 960 650 850 730 845C810 840 830 960 740 1010C640 1065 400 990 400 1130C400 1260 1090 1200 1090 1330C1090 1450 600 1390 600 1480C600 1570 800 1560 800 1660';

// Where each stage sits on the road, in the drawing's own units.
const spots = [[1080, 330], [360, 600], [1000, 850], [400, 1130], [1090, 1330], [600, 1480]];

// One drawing per stage. The a-* classes name the part that moves when the line arrives.
const art = {
  Understand: <>
    <g className="a-bob"><path className="w" d="M18 16h56a9 9 0 0 1 9 9v26a9 9 0 0 1-9 9H44L28 74V60H18a9 9 0 0 1-9-9V25a9 9 0 0 1 9-9Z" /><path className="n" d="M22 31h46M22 44h28" /></g>
    <g className="a-bob late"><path className="s" d="M56 58h44a9 9 0 0 1 9 9v20a9 9 0 0 1-9 9h-4v13L82 96H56a9 9 0 0 1-9-9V67a9 9 0 0 1 9-9Z" /><g className="k a-dots"><circle cx="65" cy="77" r="4" /><circle cx="78" cy="77" r="4" /><circle cx="91" cy="77" r="4" /></g></g>
  </>,
  Plan: <g transform="rotate(-6 60 60)">
    <rect className="b" x="22" y="16" width="70" height="92" rx="8" /><rect className="w" x="29" y="26" width="56" height="75" rx="3" /><rect className="s" x="42" y="9" width="30" height="17" rx="5" />
    <path className="n" d="M56 44h20M56 63h20M56 82h13" /><path className="v a-ticks" d="m36 43 4 5 8-9" /><path className="v a-ticks two" d="m36 62 4 5 8-9" /><path className="v a-ticks three" d="m36 81 4 5 8-9" />
    <g className="a-write"><path className="s" d="m80 98 4-14 23-23 10 10-23 23Z" /><path className="k" d="m80 98 2-7 5 5Z" /></g>
  </g>,
  Design: <>
    <rect className="w" x="10" y="20" width="92" height="74" rx="8" /><path className="n" d="M10 36h92" />
    <rect className="b a-tile" x="19" y="45" width="34" height="40" rx="4" /><rect className="s a-tile two" x="60" y="45" width="33" height="17" rx="4" /><rect className="s a-tile three" x="60" y="68" width="33" height="17" rx="4" />
    <g className="a-cursor"><path className="k ring" d="m78 72 32 13-14 5-6 14Z" /></g>
  </>,
  Build: <>
    <g className="a-spin"><path className="s" d="M84 8h9l2 8 6 3 7-4 6 6-4 7 3 6 8 2v9l-8 2-3 6 4 7-6 6-7-4-6 3-2 8h-9l-2-8-6-3-7 4-6-6 4-7-3-6-8-2v-9l8-2 3-6-4-7 6-6 7 4 6-3Z" /><circle className="b" cx="88" cy="41" r="10" /></g>
    <rect className="k ring" x="12" y="38" width="80" height="54" rx="7" /><path className="w" d="M4 92h96l-6 12H10Z" />
    <g className="code"><path className="a-type" d="M24 53h22" /><path className="a-type two sky" d="M32 65h38" /><path className="a-type three" d="M24 77h28" /></g>
  </>,
  Launch: <>
    <path className="trail a-trail" d="M6 110C34 112 50 96 40 84S18 88 30 98S62 98 68 70" />
    <g className="a-fly"><path className="w" d="M112 10 14 46l30 14Z" /><path className="b" d="M112 10 44 60l5 30 14-19Z" /><path className="s" d="M112 10 54 65l34 21Z" /></g>
  </>,
  Support: <>
    <g className="a-turn"><circle className="w" cx="60" cy="60" r="46" /><path className="b" d="M44 17A46 46 0 0 1 76 17L68 41A20 20 0 0 0 52 41ZM103 44A46 46 0 0 1 103 76L79 68A20 20 0 0 0 79 52ZM76 103A46 46 0 0 1 44 103L52 79A20 20 0 0 0 68 79ZM17 76A46 46 0 0 1 17 44L41 52A20 20 0 0 0 41 68Z" /></g>
    <circle className="s" cx="60" cy="60" r="21" /><path className="v a-ticks" d="m50 60 7 8 13-15" />
  </>,
};

export default function Process() {
  return (
    <section className="journey">
      <div className="road">
        <svg className="path" viewBox="0 0 1440 1600" aria-hidden="true">
          <path className="line" d={road} />
          <g className="tip"><circle r="22" /><circle r="10" /></g>
        </svg>
        <div className="road-head">
          <h2>From first idea to long-term support</h2>
          <p>One team from the first conversation to the years after launch.</p>
          <Link to="/contact/">Start with stage one</Link>
        </div>
        <div className="stages" data-track>
          <div className="thread" aria-hidden="true"><svg viewBox="0 0 100 1000" preserveAspectRatio="none"><path d="M-10 6C50 6 58 14 58 50C58 200 54 300 58 500S54 800 58 1000" /></svg></div>
          <ol>
            {steps.map((step, n) => (
              <li className="stage" key={step.title} style={{ '--x': `${spots[n][0] / 14.4}%`, '--y': `${spots[n][1] / 16}%` }}>
                <svg className="object" viewBox="0 0 120 120" aria-hidden="true">{art[step.title]}</svg>
                <div>
                  <span className="num" aria-hidden="true">0{n + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
