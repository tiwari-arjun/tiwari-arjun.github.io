import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import ServicePage from './ServicePage.jsx';
import { servicePages } from './services.js';

export { servicePages };

export function render() {
  return renderToString(<App />);
}

export function renderService(slug) {
  const page = servicePages.find((p) => p.slug === slug);
  return renderToString(<ServicePage page={page} />);
}
