import { hydrateRoot } from "react-dom/client";
import { Router } from "wouter";
import App from "./App";
import "./index.css";

// Pages are prerendered at build time so crawlers and the first paint get real
// content. The app hydrates that markup instead of discarding it.
//
// ssrPath is passed on the client as well: during hydration React renders with
// the server snapshot first, and wouter's server snapshot defaults to "/", so
// without this the nav's active item and the router's first render disagreed
// with the prerendered HTML on /blog, /portfolio and /contact.
// Trailing slashes are normalised before the router sees the path: the HTML for
// /blog is the prerendered /blog document, so a visitor landing on /blog/ would
// otherwise hydrate against a different location than the one it was built for.
const initialPath = window.location.pathname.replace(/\/+$/, "") || "/";

hydrateRoot(
  document.getElementById("root")!,
  <Router ssrPath={initialPath}>
    <App />
  </Router>
);
