import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { findPage } from './pages.jsx';

const page = findPage(location.pathname);
if (page) hydrateRoot(document.getElementById('root'), <StrictMode>{page.element}</StrictMode>);
