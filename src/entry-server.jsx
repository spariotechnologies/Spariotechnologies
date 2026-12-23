import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { routes } from './routes.js';
export const render = (path) => renderToString(<App initialPath={path} />);
