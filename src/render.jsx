import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { site } from './data/site.js';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The full HTML of a page, used by the dev server and by the build
export function renderPage(page, { styles, script }) {
  const title = escape(page.title);
  const description = escape(page.description);
  const url = site.url + page.path.slice(1);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}img/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Munish Prajapati, WordPress developer. I build custom WordPress sites that clients can edit themselves.">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#e4eef9">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${styles}">
<script type="module" src="${script}"></script>
</head>
<body>
<div id="root">${renderToString(<StrictMode>{page.element}</StrictMode>)}</div>
</body>
</html>
`;
}

export { findPage, pages } from './pages.jsx';
