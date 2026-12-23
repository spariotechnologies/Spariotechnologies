import { useRef } from 'react';
import { Footer, Header, PageTop } from './components/Parts.jsx';
import { usePageMotion } from './motion.js';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Work from './pages/Work.jsx';
import { Link, Router } from './router.jsx';

function Missing() {
  return (
    <PageTop title="That page is not here">
      <p>The address may have changed when we rebuilt the site.</p>
      <Link to="/" className="button">Go to the homepage</Link>
    </PageTop>
  );
}

const pages = { '/': Home, '/work/': Work, '/services/': Services, '/about/': About, '/contact/': Contact, '/404/': Missing };

function Page({ path }) {
  const scope = useRef(null);
  usePageMotion(scope);
  const View = pages[path];
  return <div ref={scope}><main id="main"><View /></main><Footer /></div>;
}

export default function App({ initialPath }) {
  return (
    <Router initialPath={initialPath}>
      {(path) => <>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <Page key={path} path={path} />
      </>}
    </Router>
  );
}
