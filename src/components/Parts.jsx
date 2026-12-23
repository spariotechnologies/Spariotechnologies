import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from '../router.jsx';
import { COMPANY, EMAIL, questions } from '../content.js';
import { Logo, markPaths } from './Brand.jsx';

const nav = [['/work/', 'Work'], ['/services/', 'Services'], ['/about/', 'About']];

export function Header() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <Link to="/" className="home" aria-label="Spario Technologies, home" onClick={close}><Logo /></Link>
      <button ref={toggle} type="button" className="toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
        {nav.map(([to, label]) => <Link to={to} key={to} onClick={close}>{label}</Link>)}
        <Link to="/contact/" className="button" onClick={close}>Start a project</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  const { path } = useRouter();
  return (
    <footer className="site-footer">
      {path !== '/contact/' && (
        <div className="closing">
          <div className="card" data-grow />
          <div className="closing-copy">
            <h2>Tell us what you need built.</h2>
            <p>A rough idea is enough. You do not need a finished brief.</p>
            <Link to="/contact/" className="button">Start a project</Link>
          </div>
          <svg className="mark big" viewBox="0 0 72 84" data-draw aria-hidden="true"><MarkPaths /></svg>
        </div>
      )}
      <div className="foot">
        <Logo />
        <nav aria-label="Footer">
          {nav.map(([to, label]) => <Link to={to} key={to}>{label}</Link>)}
          <Link to="/contact/">Contact</Link>
        </nav>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="company">
          <h2>Company</h2>
          <p>{COMPANY.name}</p>
          <p>{COMPANY.number}</p>
          <a href={COMPANY.registry} target="_blank" rel="noreferrer">Verify us<span className="unseen"> on the CAC public search (opens in a new tab)</span></a>
        </div>
        <small>© 2026 Spario Technologies</small>
      </div>
    </footer>
  );
}

function MarkPaths() { return markPaths.map((d) => <path d={d} key={d} />); }

export function PageTop({ title, children }) {
  return (
    <section className="page-top">
      <h1 tabIndex={-1}>{title}</h1>
      <div className="intro">{children}</div>
    </section>
  );
}

export function Questions() {
  return (
    <div className="questions">
      {questions.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  );
}

export function Pipeline() {
  return (
    <div className="pipeline" data-pipeline role="img" aria-label="Diagram: a candidate moves through four stages, from submitted to shortlisted, interview and hired">
      {[['Submitted', 4], ['Shortlisted', 3], ['Interview', 2], ['Hired', 1]].map(([name, count]) => (
        <div className="lane" key={name}>
          <b>{name}</b>
          <i className="slot" />
          {Array.from({ length: count - 1 }, (_, i) => <i className="person" key={i} />)}
        </div>
      ))}
      <i className="person moving" />
    </div>
  );
}

