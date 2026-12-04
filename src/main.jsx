// Entry point, kept tiny on purpose. Every page is prerendered, so its full HTML and CSS can be
// painted before any of the site's JavaScript runs. We let the browser paint that once, then
// load and start the app (src/boot.jsx), which hydrates the prerendered page. This keeps script
// work out of the way of the first paint and the hero image on slow phones.
// (requestAnimationFrame runs just before the next paint; the setTimeout runs right after it.)
const start = () => requestAnimationFrame(() => setTimeout(() => { import('./boot.jsx'); }, 0));

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
