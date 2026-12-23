import small from '../images/marthire-1100.webp';
import large from '../images/marthire-1900.webp';
import { PageTop, Pipeline } from '../components/Parts.jsx';
import { MARTHIRE_URL, hireFeatures } from '../content.js';

export default function Work() {
  return <>
    <PageTop title="MartHire, a recruitment platform we built">
      <p>Spario designed and developed MartHire for African businesses and international organizations. It is designed to manage hiring in one workspace, from planning a vacancy to recording the outcome. The early-access waitlist is open.</p>
      <a className="button" href={MARTHIRE_URL} target="_blank" rel="noopener">See the MartHire waitlist<span className="unseen"> (opens in a new tab)</span></a>
    </PageTop>
    <div className="shot">
      <img src={large} srcSet={`${small} 1100w, ${large} 1900w`} sizes="(max-width: 1300px) 92vw, 1240px" width="1900" height="896" fetchPriority="high" alt="The MartHire homepage, with a dotted world map linking two countries" />
    </div>
    <section className="band">
      <div className="head">
        <h2>The problem</h2>
        <p>Recruitment spread across spreadsheets, email threads and manual follow-ups. Nobody can see where a candidate stands without asking someone.</p>
      </div>
    </section>
    <section className="band panel">
      <div className="head">
        <h2>Every candidate has a visible stage</h2>
        <p>An application moves from submitted to shortlisted, interview and a final decision: hired or rejected. The whole hiring team sees the same board.</p>
      </div>
      <Pipeline />
    </section>
    <section className="band">
      <div className="head"><h2>What MartHire is designed to do</h2></div>
      <dl className="rows">
        {hireFeatures.map((f) => <div key={f.title}><dt>{f.title}</dt><dd>{f.copy}</dd></div>)}
      </dl>
    </section>
  </>;
}
