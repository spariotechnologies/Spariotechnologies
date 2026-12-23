export const routes = {
  '/': {
    name: 'home',
    title: 'Spario Technologies | Websites, apps and software',
    description: 'Spario Technologies designs, builds and supports websites, web platforms, mobile apps and business software for companies, NGOs and government institutions.',
  },
  '/work/': {
    name: 'work', label: 'Work',
    title: 'MartHire recruitment platform | Spario Technologies',
    description: 'MartHire, built by Spario Technologies, puts vacancies, applications, shortlisting and interviews in one workspace for African businesses and international organizations.',
  },
  '/services/': {
    name: 'services', label: 'Services',
    title: 'Web design, apps, automation and support | Spario Technologies',
    description: 'Websites and online stores, web and mobile applications, business automation, AI, cloud, databases and software maintenance from Spario Technologies.',
  },
  '/about/': {
    name: 'about', label: 'About',
    title: 'About the team | Spario Technologies',
    description: 'Meet the people behind Spario Technologies and see how a project moves from requirements through to support.',
  },
  '/contact/': {
    name: 'contact', label: 'Start a project',
    title: 'Start a project | Spario Technologies',
    description: 'Tell Spario Technologies what you need: a website, an app, business software or technical support.',
  },
  '/404/': { name: 'missing', title: 'Page not found | Spario Technologies', description: 'This page does not exist.' },
};

// Addresses used by the previous site (they lived after a # in the URL).
const moved = {
  '/services': '/services/', '/solutions': '/services/', '/clients': '/services/', '/testimonials': '/services/',
  '/projects': '/work/', '/approach': '/about/', '/team': '/about/', '/about': '/about/', '/contact': '/contact/',
};

export function legacyTarget(hash) {
  if (!hash.startsWith('#/')) return null;
  const path = hash.slice(1).split(/[?#]/)[0].replace(/(.)\/$/, '$1');
  if (path.startsWith('/projects/')) return '/work/';
  return Object.hasOwn(moved, path) ? moved[path] : null;
}

export function matchRoute(pathname) {
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  return Object.hasOwn(routes, path) ? path : '/404/';
}
