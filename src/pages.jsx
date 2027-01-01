import { site } from './data/site.js';
import { workflows } from './data/workflows.js';
import CaseStudy from './pages/CaseStudy.jsx';
import Home from './pages/Home.jsx';
import Workflows from './pages/Workflows.jsx';

// Every page of the site: its address, its search engine details and what it shows
export const pages = [
  { path: '/', file: 'index.html', title: site.title, description: site.description, element: <Home /> },
  {
    path: '/workflows.html',
    file: 'workflows.html',
    title: `Automation workflows | ${site.name}`,
    description: 'n8n workflows by Munish Prajapati for sales leads, pre-sales handover, hiring, new joiner records, lost deal reviews and error alerts.',
    element: <Workflows />,
  },
  ...workflows.map(({ slug, title, summary }) => ({
    path: `/workflows/${slug}.html`,
    file: `workflows/${slug}.html`,
    title: `${title} automation | ${site.name}`,
    description: summary,
    element: <CaseStudy slug={slug} />,
  })),
];

// GitHub Pages also answers without ".html"
const tidy = (path) => path.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/(.)\/$/, '$1');

export const findPage = (path) => pages.find((page) => tidy(page.path) === tidy(path));
