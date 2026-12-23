import { audiences } from '../content.js';
import { markPaths } from './Brand.jsx';

const Pin = ({ x, y }) => <g data-pop><path className="blue" d={`M${x} ${y}c-14-18-21-27-21-38a21 21 0 0 1 42 0c0 11-7 20-21 38Z`} /><circle className="white" cx={x} cy={y - 38} r="8" /></g>;

// One illustration per kind of organization, in the order used by `audiences`.
const art = [
  <>
    <rect className="white" x="30" y="16" width="320" height="260" rx="14" />
    <g data-pop><rect className="blue" x="50" y="34" width="52" height="12" rx="6" /><rect className="mid" x="218" y="36" width="40" height="8" rx="4" /><rect className="dark" x="272" y="30" width="58" height="20" rx="10" /></g>
    {[50, 146, 242].map((x, i) => (
      <g data-pop key={x}>
        <rect className="pale" x={x} y="66" width="88" height="88" rx="10" />
        {[<path className="blue" d="m76 90 12-6h12l12 6 6 14-10 5v27H80v-27l-10-5Z" key="a" />, <path className="blue" d="M166 98h48l5 40h-58Zm12 0a12 14 0 0 1 24 0" key="b" />, <path className="blue" d="M258 126c14-2 22-10 28-20l10 10 18 6c6 2 6 12 2 14h-58Z" key="c" />][i]}
        <rect className="dark" x={x} y="166" width="58" height="8" rx="4" /><rect className="mid" x={x} y="182" width="36" height="8" rx="4" />
      </g>
    ))}
    <g data-pop><rect className="dark" x="278" y="146" width="176" height="60" rx="14" /><circle className="sky" cx="308" cy="176" r="15" /><path className="stroke" stroke="#11191e" data-line d="m301 176 5 6 10-12" /><text className="light" x="334" y="182">New order</text></g>
  </>,
  <>
    {['M140 50C200 50 190 115 240 115', 'M140 180C200 180 190 115 240 115', 'M340 50C280 50 290 115 240 115', 'M340 180C280 180 290 115 240 115'].map((d) => <path className="wire" data-line d={d} key={d} />)}
    {[['CRM', 20, 22], ['ERP', 20, 152], ['Cloud', 340, 22], ['Data', 340, 152]].map(([name, x, y]) => <g data-pop key={name}><rect className="pale" x={x} y={y} width="120" height="56" rx="14" /><circle className="blue" cx={x + 28} cy={y + 28} r="8" /><text x={x + 48} y={y + 34}>{name}</text></g>)}
    <g data-pop><circle className="blue" cx="240" cy="115" r="42" /><g className="stroke" stroke="#fff" transform="translate(216 88) scale(.65)">{markPaths.map((d) => <path d={d} key={d} />)}</g></g>
  </>,
  <>
    <path className="pale" d="M20 96c24-40 70-26 104-56s92-34 130-14 74-10 118 6 84 60 74 108-52 62-96 72-70 40-126 34-92 8-134-10-94-84-70-140Z" />
    <path className="river" d="M150 32c-10 50 44 66 34 112s-34 60-24 102" />
    <path className="route" d="M108 164C160 210 212 196 238 138S330 70 368 128" />
    <Pin x={108} y={164} /><Pin x={238} y={138} /><Pin x={368} y={128} />
    <g data-pop><rect className="dark" x="256" y="158" width="196" height="54" rx="14" /><circle className="sky" cx="282" cy="185" r="8" /><text className="light" x="302" y="191">Report received</text></g>
  </>,
  <>
    <rect className="white" x="40" y="16" width="400" height="260" rx="14" />
    <text x="64" y="52">Applications</text>
    {[['Approved', 'done', 74], ['In review', 'wait', 126], ['Approved', 'done', 178]].map(([label, tone, y]) => (
      <g data-pop key={y}><path stroke="#dbe0e3" d={`M64 ${y - 6}h352`} /><rect className="pale" x="64" y={y + 4} width="32" height="32" rx="8" /><path className="stroke thin" stroke="#0769a0" d={`M72 ${y + 14}h16M72 ${y + 20}h16M72 ${y + 26}h9`} /><rect className="dark" x="110" y={y + 9} width="104" height="8" rx="4" /><rect className="mid" x="110" y={y + 24} width="68" height="7" rx="3.5" /><rect className={tone} x="312" y={y + 5} width="104" height="30" rx="15" /><text className="chip" textAnchor="middle" x="364" y={y + 25}>{label}</text></g>
    ))}
  </>,
];

export default function Sectors() {
  return (
    <ul className="sectors">
      {audiences.map((a, n) => (
        <li key={a.name}>
          <h3>{a.name}</h3>
          <p>{a.copy}</p>
          <svg viewBox="0 0 480 230" data-sector aria-hidden="true">{art[n]}</svg>
        </li>
      ))}
    </ul>
  );
}
