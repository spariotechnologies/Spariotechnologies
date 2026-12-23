import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import '@fontsource-variable/funnel-display';
import '@fontsource-variable/funnel-sans';
import './styles.css';
import App from './App.jsx';
import { currentPath } from './router.jsx';

const root = document.getElementById('root');
const app = <StrictMode><App initialPath={currentPath()} /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

if (__ON_VERCEL__) inject();
