import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import ServicePage from './ServicePage.jsx';
import { ProjectPage, ProjectsPage, VideosPage, AboutPage } from './MorePages.jsx';
import { servicePages } from './services.js';
import { projects, videoInfo, pageMeta } from './pages.js';
import { agency } from './content.js';

export { servicePages, projects, videoInfo, pageMeta, agency };

export const render = () => renderToString(<App />);
export const renderService = (slug) => renderToString(<ServicePage page={servicePages.find((p) => p.slug === slug)} />);
export const renderProject = (slug) => renderToString(<ProjectPage project={projects.find((p) => p.slug === slug)} />);
export const renderProjects = () => renderToString(<ProjectsPage />);
export const renderVideos = () => renderToString(<VideosPage />);
export const renderAbout = () => renderToString(<AboutPage />);
