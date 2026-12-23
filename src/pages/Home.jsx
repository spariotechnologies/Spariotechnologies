import saviour from '../images/saviour-paul.webp';
import Drawing from '../components/Drawings.jsx';
import { Questions } from '../components/Parts.jsx';
import Marquee from '../components/Marquee.jsx';
import Process from '../components/Process.jsx';
import Scene from '../components/Scene.jsx';
import Sectors from '../components/Sectors.jsx';
import { services, team } from '../content.js';
import { Link } from '../router.jsx';

const lead = team[0];

export default function Home() {
  return <>
    <section className="hero">
      <h1 tabIndex={-1}>We build websites and software, then keep them running.</h1>
      <p>Spario Technologies designs, develops and supports websites, web platforms, mobile apps and business systems.</p>
      <div className="actions">
        <Link to="/contact/" className="button">Start a project</Link>
        <Link to="/work/" className="plain">See our work</Link>
      </div>
      <Scene />
    </section>

    <Marquee />

    <section className="band">
      <div className="head">
        <h2>One team for the whole job</h2>
        <p>Design, development and support from the same people. Hire us for one service or all four.</p>
      </div>
      <ul className="services">
        {services.map((s) => (
          <li key={s.id}>
            <Link to="/services/">
              <span className="art"><Drawing id={s.id} /></span>
              <h3>{s.title}</h3>
              <span className="about">
                <span>{s.short}</span>
                <span className="tags">{s.offerings.slice(0, 3).map((o) => <span key={o}>{o}</span>)}</span>
              </span>
              <svg className="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className="band panel">
      <div className="head">
        <h2>Built around the work you do</h2>
        <div>
          <p>A shop, a ministry and an aid program need different systems. We start with how yours runs.</p>
          <Link to="/contact/" className="plain">Tell us about your organization</Link>
        </div>
      </div>
      <Sectors />
    </section>

    <Process />

    <section className="band lead">
      <img src={saviour} width="720" height="900" loading="lazy" alt={`Portrait of ${lead.name}`} />
      <div>
        <h2>{lead.name} leads the engineering</h2>
        <p>{lead.bio}</p>
        <ul className="tags">{lead.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        <Link to="/about/" className="plain">Meet the team</Link>
      </div>
    </section>

    <section className="band faq">
      <h2>Questions clients ask before starting</h2>
      <Questions />
    </section>
  </>;
}
