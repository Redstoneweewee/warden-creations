import App from "./App";
import Home from "./pages/Home";
import AddonPage from "./pages/AddonPage";
import PressKit from "./pages/PressKit";
import NotFound from "./pages/NotFound";

// Shared by the browser (main.jsx) and the build, which renders each page to HTML (entry-server.jsx)
export const routes = [
  {
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "addons/:slug", element: <AddonPage /> },
      { path: "press/simple-arsenal", element: <PressKit /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
