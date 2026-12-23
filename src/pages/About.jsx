import blessing from '../images/longjohn-blessing.webp';
import saviour from '../images/saviour-paul.webp';
import { PageTop } from '../components/Parts.jsx';
import Process from '../components/Process.jsx';
import { principles, team } from '../content.js';

const photos = { saviour: [saviour, 720, 900], blessing: [blessing, 335, 419] };

export default function About() {
  return <>
    <PageTop title="The people behind Spario">
      <p>Spario Technologies is a software and web company. We design, develop, deploy and maintain digital systems for public and private organizations.</p>
    </PageTop>
    <section className="band">
      <div className="team">
        {team.map((p) => {
          const [src, width, height] = photos[p.photo];
          return (
            <article key={p.name} className={p.photo}>
              <img src={src} width={width} height={height} alt={`Portrait of ${p.name}`} />
              <h2>{p.name}</h2>
              <p className="role">{p.role}</p>
              <p>{p.bio}</p>
              <ul>{p.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </section>
    <section className="band panel">
      <div className="head"><h2>What we hold ourselves to</h2></div>
      <dl className="rows">{principles.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.copy}</dd></div>)}</dl>
    </section>
    <Process />
  </>;
}
