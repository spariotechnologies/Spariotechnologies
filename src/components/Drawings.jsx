// Line drawings for the four services, in the same stroke as the Spario mark.
const art = {
  websites: <>
    <rect x="40" y="30" width="320" height="210" rx="14" /><path d="M40 66h320M60 48h.1M76 48h.1M92 48h.1" />
    <path d="M66 100h118M66 122h84" /><rect x="66" y="148" width="74" height="26" rx="13" />
    <rect x="212" y="92" width="122" height="84" rx="8" /><path d="m212 160 34-32 28 24 20-16 40 34" /><circle cx="306" cy="114" r="8" />
    <path d="M66 204h76M162 204h76M258 204h76" />
  </>,
  software: <>
    <rect x="30" y="50" width="250" height="180" rx="14" /><path d="M30 84h250M92 84v146" />
    <path d="M48 108h26M48 128h26M48 148h26" /><path d="M116 200v-34M146 200v-58M176 200v-42M206 200v-76M236 200v-54" />
    <rect x="248" y="20" width="118" height="226" rx="20" className="solid" /><path d="M292 38h30" />
    <circle cx="307" cy="92" r="26" /><path d="m296 92 8 9 15-18M272 142h70M272 164h48" /><rect x="272" y="190" width="70" height="28" rx="14" />
  </>,
  automation: <>
    <rect x="24" y="36" width="86" height="54" rx="12" /><rect x="24" y="178" width="86" height="54" rx="12" />
    <path d="M42 56h50M42 70h30M42 198h50M42 212h30" />
    <path d="M110 63h24c26 0 20 72 46 72M110 205h24c26 0 20-70 46-70" />
    <path d="m212 95 40 40-40 40-40-40z" /><path d="m200 135 9 10 17-20" />
    <path d="M252 135h30M282 135c20 0 8-72 28-72M282 135c20 0 8 70 28 70" />
    <circle cx="340" cy="63" r="30" /><circle cx="340" cy="205" r="30" />
    <circle cx="340" cy="55" r="8" /><path d="M325 77c3-14 27-14 30 0M328 205l8 9 16-19" />
  </>,
  support: <>
    <path d="M112 132a46 46 0 0 1 6-91 66 66 0 0 1 126-6 50 50 0 0 1 48 97z" />
    <path d="M150 132v34M200 132v34M250 132v34" />
    <ellipse cx="200" cy="182" rx="86" ry="16" /><path d="M114 182v48c0 9 38 16 86 16s86-7 86-16v-48" />
    <path d="M150 88h22l12-26 20 50 14-24h32" />
  </>,
};

export default function Drawing({ id }) {
  return <svg className="drawing" viewBox="0 0 400 270" data-draw aria-hidden="true">{art[id]}</svg>;
}
