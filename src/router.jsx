import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { legacyTarget, matchRoute, routes } from './routes.js';

// Preview builds are hosted under an unknown folder, so they route on the hash.
const PREVIEW = import.meta.env.VITE_PREVIEW === '1';
const RouterContext = createContext({ path: '/', navigate: () => {} });
export const useRouter = () => useContext(RouterContext);
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hashFor = (path) => (path === '/' ? '#home' : `#${routes[path].name}`);
export const hrefFor = (path) => (PREVIEW ? hashFor(path) : path);

export function currentPath() {
  if (!PREVIEW) return matchRoute(window.location.pathname);
  const name = window.location.hash.slice(1);
  return Object.keys(routes).find((p) => routes[p].name === name) ?? '/';
}

export function Link({ to, children, onClick, ...props }) {
  const { path, navigate } = useRouter();
  return (
    <a
      href={hrefFor(to)}
      aria-current={path === to ? 'page' : undefined}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

export function Router({ initialPath, children }) {
  const [path, setPath] = useState(initialPath);
  const pathRef = useRef(initialPath);
  const curtain = useRef(null);
  const scrolls = useRef(new Map());
  const entry = useRef('first');
  const firstRender = useRef(true);
  const running = useRef(null);

  const show = useCallback((next, y) => {
    pathRef.current = next;
    flushSync(() => setPath(next));
    window.scrollTo(0, y);
  }, []);

  const navigate = useCallback((next) => {
    // A second click during a transition wins: finish the first one immediately.
    running.current?.progress(1);
    if (next === pathRef.current) {
      window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    const commit = () => {
      scrolls.current.set(entry.current, window.scrollY);
      entry.current = `${Date.now()}-${Math.random()}`;
      window.history.pushState({ key: entry.current }, '', hrefFor(next));
      show(next, 0);
    };
    if (reducedMotion() || !curtain.current) { commit(); return; }
    running.current = gsap.timeline({ onComplete: () => { running.current = null; } })
      .set(curtain.current, { visibility: 'visible', yPercent: 100 })
      .to(curtain.current, { yPercent: 0, duration: 0.32, ease: 'power3.in' })
      .add(commit)
      .to(curtain.current, { yPercent: -100, duration: 0.42, ease: 'power3.out' }, '+=0.04')
      .set(curtain.current, { visibility: 'hidden' });
  }, [show]);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.history.replaceState({ key: entry.current }, '');
    const legacy = PREVIEW ? null : legacyTarget(window.location.hash);
    if (legacy) {
      window.history.replaceState({ key: entry.current }, '', legacy);
      show(legacy, 0);
    }
    const onPop = (event) => {
      const next = currentPath();
      running.current?.progress(1);
      // In-page anchors such as the skip link also fire popstate; leave those to the browser.
      if (next === pathRef.current && !event.state?.key) return;
      scrolls.current.set(entry.current, window.scrollY);
      entry.current = event.state?.key ?? 'first';
      show(next, scrolls.current.get(entry.current) ?? 0);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [show]);

  useLayoutEffect(() => {
    document.title = routes[path].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', routes[path].description);
    if (firstRender.current) { firstRender.current = false; return; }
    document.querySelector('main h1')?.focus({ preventScroll: true });
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children(path)}
      <div className="curtain" ref={curtain} aria-hidden="true" />
    </RouterContext.Provider>
  );
}
