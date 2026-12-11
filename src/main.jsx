import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "./App";
import Home from "./pages/Home";
import AddonPage from "./pages/AddonPage";
import NotFound from "./pages/NotFound";
import { music } from "./data/site";
import { startMusic } from "./lib/music";
import { trackSlides } from "./lib/slides";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/grid.css";
import "./styles/addon.css";
import "./styles/transitions.css";

const router = createBrowserRouter(
  [
    {
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        { path: "addons/:slug", element: <AddonPage /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ],
  // Served from /<repo>/ on GitHub Pages (vite.config.js `base`)
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);

// Before the app subscribes, so the slide direction is set before each view transition starts
trackSlides(router);
if (music.enabled) startMusic();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
