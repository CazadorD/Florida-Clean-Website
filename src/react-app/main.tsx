import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@/react-app/index.css";
import App from "@/react-app/App.tsx";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
// Pages built ahead of time already hold their HTML (for Google); other routes start empty.
// Other addresses get the home page's file as a fallback, so start those from empty.
if (root.dataset.path === window.location.pathname) hydrateRoot(root, app);
else { root.replaceChildren(); createRoot(root).render(app); }
