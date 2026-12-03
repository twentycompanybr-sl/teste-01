import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { prerenderRoutes } from './config/seo';
import { site } from './config/site';
import { headTags } from './lib/head';

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export { headTags, prerenderRoutes, site };
