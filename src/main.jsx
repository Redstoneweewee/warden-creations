import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "./routes";
import { addons } from "./data/addons";
import { music } from "./data/site";
import { startAnalytics } from "./lib/analytics";
import { startMusic } from "./lib/music";
import { trackSlides } from "./lib/slides";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/grid.css";
import "./styles/addon.css";
import "./styles/transitions.css";

// Other spellings of a page's address (/index.html, /addons/x.html, /addons/x/) become the real one
const { pathname, search, hash } = window.location;
const clean = pathname.replace(/(\/index)?\.html$/, "").replace(/\/+$/, "") || "/";
// and so does an add-on's short address (/guns)
const short = addons.find((a) => a.shortcut && clean === `/${a.shortcut}`);
const real = short ? `/addons/${short.slug}` : clean;
if (real !== pathname) window.history.replaceState(window.history.state, "", real + search + hash);

const router = createBrowserRouter(routes);

// Before the app subscribes, so the slide direction is set before each view transition starts
trackSlides(router);
if (music.enabled) startMusic();
startAnalytics();

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
// Built pages arrive with their HTML already in place; the dev server and 404.html start empty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
