import { ArrowIcon, ImageFrame, RouteLink } from './PageElements.jsx';

const iconDrawings = {
  browser: (
    <>
      <rect x="7.5" y="9.5" width="33" height="29" rx="4" />
      <path d="M7.5 17h33M13 13.2h.01M17 13.2h.01M21 13.2h.01" />
      <path d="M14 23h12M14 28h20M14 33h15" />
    </>
  ),
  mobile: (
    <>
      <rect x="16" y="5" width="16" height="38" rx="4" />
      <path d="M21 10h6M22 37h4M21 17h6v12h-6z" />
    </>
  ),
  compass: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="m31 17-4.5 9.5L17 31l4.5-9.5z" />
      <circle cx="24" cy="24" r="1.2" />
    </>
  ),
  workflow: (
    <>
      <rect x="7" y="10" width="10" height="10" rx="2" />
      <rect x="31" y="19" width="10" height="10" rx="2" />
      <rect x="7" y="32" width="10" height="10" rx="2" />
      <path d="M17 15h6a8 8 0 0 1 8 8M17 37h6a8 8 0 0 0 8-8" />
    </>
  ),
  cloudDatabase: (
    <>
      <path d="M14 25a8 8 0 0 1 1.6-15.8A11 11 0 0 1 36 13a6.5 6.5 0 0 1-.5 13H15" />
      <ellipse cx="24" cy="29" rx="8.5" ry="3.2" />
      <path d="M15.5 29v8c0 1.8 3.8 3.2 8.5 3.2s8.5-1.4 8.5-3.2v-8M15.5 33c0 1.8 3.8 3.2 8.5 3.2s8.5-1.4 8.5-3.2" />
    </>
  ),
  wrench: (
    <path d="M31.4 10.2a10.3 10.3 0 0 0-12.7 12.7L9.3 32.3a4.3 4.3 0 1 0 6.1 6.1l9.4-9.4a10.3 10.3 0 0 0 12.7-12.7l-6.2 6.2-5.8-5.8z" />
  ),
  dashboard: (
    <>
      <rect x="7.5" y="9" width="33" height="30" rx="4" />
      <path d="M7.5 17h33" />
      <rect x="13" y="23" width="9" height="10" rx="1" />
      <path d="M27 23h7M27 28h7M27 33h7" />
    </>
  ),
  people: (
    <>
      <circle cx="19" cy="16" r="5" />
      <path d="M9 36v-3a10 10 0 0 1 20 0v3z" />
      <circle cx="34" cy="17" r="4" />
      <path d="M31 27a8 8 0 0 1 8 8v1h-6" />
    </>
  ),
  network: (
    <>
      <circle cx="24" cy="24" r="5" />
      <circle cx="11" cy="12" r="3.5" />
      <circle cx="37" cy="12" r="3.5" />
      <circle cx="11" cy="36" r="3.5" />
      <circle cx="37" cy="36" r="3.5" />
      <path d="m20 20-6.5-6M28 20l6.5-6M20 28l-6.5 6M28 28l6.5 6" />
    </>
  ),
  sparkle: (
    <>
      <path d="m24 7 3.5 10.5L38 21l-10.5 3.5L24 35l-3.5-10.5L10 21l10.5-3.5z" />
      <path d="m38 31 1.7 4.8 4.8 1.7-4.8 1.7L38 44l-1.7-4.8-4.8-1.7 4.8-1.7z" />
    </>
  ),
};

function CardIcon({ name, className }) {
  return (
    <span className={className} aria-hidden="true">
      <svg
        data-card-icon
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        aria-hidden="true"
      >
        {iconDrawings[name] ?? iconDrawings.browser}
      </svg>
    </span>
  );
}

function serviceIconFor(title = '') {
  const name = title.toLowerCase();
  if (name.includes('mobile')) return 'mobile';
  if (name.includes('consult')) return 'compass';
  if (name.includes('automation')) return 'workflow';
  if (name.includes('cloud') || name.includes('database')) return 'cloudDatabase';
  if (name.includes('maintenance')) return 'wrench';
  return 'browser';
}

function solutionIconFor(title = '') {
  const name = title.toLowerCase();
  if (name.includes('hr') || name.includes('recruitment')) return 'people';
  if (name.includes('portal')) return 'browser';
  if (name.includes('crm') || name.includes('erp')) return 'network';
  if (name.includes('cloud') || name.includes('database')) return 'cloudDatabase';
  if (name.includes('ai')) return 'sparkle';
  return 'dashboard';
}

export function ServiceCard({ service }) {
  return <article className="service-card" data-stagger-item data-hover-card>
    <div className="service-card-top">
      <span className="service-card-category">{service.category}</span>
      <CardIcon className="service-card-icon" name={serviceIconFor(service.title)} />
    </div>
    <h3>{service.title}</h3>
    <p>{service.value}</p>
    <ul className="service-card-offerings" aria-label={`${service.title} offerings`}>
      {service.offerings.map((offering) => <li key={offering}>{offering}</li>)}
    </ul>
  </article>;
}

export function ProcessCard({ step }) {
  return <article className="process-card" data-stagger-item data-hover-card>
    <ImageFrame src={step.image} alt={step.alt} className="process-image" />
    <div className="process-card-copy"><span>{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></div>
  </article>;
}

export function SectorCard({ sector }) {
  return <article className="sector-card" data-stagger-item data-hover-card>
    <span className="sector-card-number">{sector.number}</span>
    <h3>{sector.title}</h3>
    <p>{sector.value}</p>
    <div className="sector-card-examples"><small>Relevant capabilities</small><span>{sector.examples}</span></div>
  </article>;
}

export function SolutionCard({ solution }) {
  return <article className="solution-card" data-stagger-item data-hover-card>
    <div className="solution-card-top">
      <span className="solution-card-number">{solution.number}</span>
      <CardIcon className="solution-card-icon" name={solutionIconFor(solution.title)} />
    </div>
    <h3>{solution.title}</h3>
    <p>{solution.copy}</p>
    <div className="solution-card-fit">{solution.fit}</div>
    <RouteLink to="/contact" className="solution-card-link">Discuss this solution <ArrowIcon diagonal /></RouteLink>
  </article>;
}

export function DeliveryModelCard({ model, index }) {
  return <article className="package-card" data-stagger-item data-hover-card>
    <div className="package-card-top"><span>0{index + 1}</span><span>{model.category}</span></div>
    <h3>{model.name}</h3>
    <p>{model.copy}</p>
    <RouteLink to="/contact" className="package-link">Discuss your requirements <ArrowIcon diagonal /></RouteLink>
  </article>;
}

export function DisciplineCard({ discipline }) {
  return <article className="discipline-card" data-stagger-item data-hover-card>
    <div className="team-card-head"><span className="team-initials">{discipline.number}</span><span className="team-expertise">{discipline.expertise}</span></div>
    <h3>{discipline.title}</h3>
    <p className="team-bio">{discipline.copy}</p>
  </article>;
}
