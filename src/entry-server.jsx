// Build only (vite.config.js): renders a page to HTML, so search engines and link previews
// get the full text and tags without running any JavaScript.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { routes } from "./routes";
import { site } from "./data/site";

export { addons } from "./data/addons";
export { site };

const BODY_START = '<a class="skip"'; // the first element in App

export async function render(path) {
  const { query, dataRoutes } = createStaticHandler(routes);
  const context = await query(new Request(site.url + path));
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={createStaticRouter(dataRoutes, context)} context={context} hydrate={false} />
    </StrictMode>,
  );
  // React puts the page's <title>, <meta>, and <link> tags first: those belong in <head>
  const split = html.indexOf(BODY_START);
  if (split < 1) throw new Error(`Can't tell head from body in the HTML for ${path}`);
  return { head: html.slice(0, split), body: html.slice(split) };
}
