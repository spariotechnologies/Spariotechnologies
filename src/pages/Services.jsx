import Drawing from '../components/Drawings.jsx';
import { PageTop } from '../components/Parts.jsx';
import { audiences, engagements, services } from '../content.js';

export default function Services() {
  return <>
    <PageTop title="Design it, build it, look after it">
      <p>Four services that work on their own or together. Every engagement starts with what your organization needs to get done.</p>
    </PageTop>
    {services.map((s) => (
      <section className={`service ${s.id}`} key={s.id}>
        <div className="art"><Drawing id={s.id} /></div>
        <div>
          <h2>{s.title}</h2>
          <p>{s.detail}</p>
          <ul>{s.offerings.map((o) => <li key={o}>{o}</li>)}</ul>
        </div>
      </section>
    ))}
    <section className="band">
      <div className="head"><h2>Three ways to work with us</h2></div>
      <dl className="rows">{engagements.map((e) => <div key={e.name}><dt>{e.name}</dt><dd>{e.copy}</dd></div>)}</dl>
    </section>
    <section className="band panel">
      <div className="head"><h2>Who we build for</h2></div>
      <dl className="rows">{audiences.map((a) => <div key={a.name}><dt>{a.name}</dt><dd>{a.copy}</dd></div>)}</dl>
    </section>
  </>;
}
