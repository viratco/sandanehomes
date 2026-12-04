import React, { lazy, Suspense } from 'react';

// Code-splits a page: each page's code (and the data it imports) loads in its own chunk, so a
// visitor to one page doesn't download every page on the site.
//
// How it stays safe for SEO and hydration:
// - The build calls preloadAllPages() before prerendering (entry-server.jsx), so every page
//   renders in full into the static HTML, inside a <Suspense> boundary.
// - In the browser the same <Suspense> boundary wraps the page. If its chunk hasn't arrived
//   when React hydrates, React keeps the prerendered HTML on screen and hydrates that part as
//   soon as the chunk loads (selective hydration), so there is no flash and no mismatch.
// - CSS is not split (vite.config.js: cssCodeSplit false), so prerendered pages are styled
//   before any page chunk loads.
// Navigating to a page that hasn't loaded yet shows a blank, full-height placeholder briefly.
const loaders = [];
const placeholder = <div style={{ minHeight: '100vh' }} aria-busy="true" />;

export function lazyPage(loader) {
  let Loaded = null;
  const load = () => loader().then((mod) => {
    Loaded = mod.default;
    return mod;
  });
  const Lazy = lazy(load);
  loaders.push(load);

  const Page = (props) => (
    <Suspense fallback={placeholder}>
      {Loaded ? <Loaded {...props} /> : <Lazy {...props} />}
    </Suspense>
  );
  return Page;
}

export const preloadAllPages = () => Promise.all(loaders.map((load) => load()));
