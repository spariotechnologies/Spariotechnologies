import { useRef, useState } from 'react';
import { PageTop } from '../components/Parts.jsx';
import { EMAIL, needs } from '../content.js';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

const compose = (f) => [
  `Name: ${f.name}`, `Email: ${f.email}`, `Organization: ${f.organization || 'Not given'}`, `Looking for: ${f.need}`, '', f.details,
].join('\n');

export default function Contact() {
  const [state, setState] = useState('idle'); // idle | sending | sent | draft | failed
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState('');
  const result = useRef(null);

  const finish = (next) => {
    setState(next);
    requestAnimationFrame(() => result.current?.focus());
  };

  const submit = async (event) => {
    event.preventDefault();
    if (state === 'sending') return;
    const form = event.currentTarget;
    const fields = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    if (fields.website) return; // Hidden field: only bots fill it in.
    delete fields.website;
    const text = compose(fields);
    setMessage(text);
    setCopied('');
    if (!ENDPOINT) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project inquiry from ${fields.name}`)}&body=${encodeURIComponent(text)}`;
      finish('draft');
      return;
    }
    setState('sending');
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields), signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      finish('sent');
    } catch {
      finish('failed');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied('Copied');
    } catch {
      setCopied('Copying is blocked here. Select the text above instead.');
    }
  };

  return <>
    <PageTop title="Tell us what you need built">
      <p>What are you working on, and what would a good result look like? A few sentences are enough.</p>
      <p>Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </PageTop>
    <section className="band">
      <form className="contact" onSubmit={submit}>
        <label htmlFor="name">Your name<input id="name" name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" title="Enter your name" /></label>
        <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" required maxLength={200} /></label>
        <label htmlFor="organization">Organization (optional)<input id="organization" name="organization" autoComplete="organization" maxLength={150} /></label>
        <label htmlFor="need">What do you need?<select id="need" name="need">{needs.map((n) => <option key={n}>{n}</option>)}</select></label>
        <label htmlFor="details" className="wide">About the project<textarea id="details" name="details" rows={6} required maxLength={1500} /></label>
        <label className="trap" aria-hidden="true" htmlFor="website">Website<input id="website" name="website" tabIndex={-1} autoComplete="off" /></label>
        <div className="wide">
          <button className="button" type="submit" disabled={state === 'sending'}>
            {ENDPOINT ? (state === 'sending' ? 'Sending…' : 'Send inquiry') : 'Write the email'}
          </button>
          {!ENDPOINT && <p className="hint">Opens a draft in your email app. Nothing is sent until you send it.</p>}
        </div>
      </form>
      {['draft', 'failed', 'sent'].includes(state) && (
        <div className="result" ref={result} tabIndex={-1} role="status">
          {state === 'sent' && <><h2>Inquiry sent</h2><p>We will reply to the email address you gave.</p></>}
          {state !== 'sent' && <>
            <h2>{state === 'draft' ? 'Your email is ready' : 'Your inquiry was not sent'}</h2>
            <p>{state === 'draft' ? 'If your email app did not open, copy this and send it to' : 'The connection failed. Try again, or copy this and send it to'} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            <pre>{message}</pre>
            <button type="button" className="button" onClick={copy}>Copy message</button> <span aria-live="polite">{copied}</span>
          </>}
        </div>
      )}
    </section>
  </>;
}
