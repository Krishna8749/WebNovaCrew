import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Pages are prerendered at build time so crawlers and the first paint get real
// content. The app is then rendered normally over that markup: hydrating it is
// not safe yet because several components nest an <a> inside a <Link>, which the
// HTML parser splits, so the DOM can never match the React tree.
createRoot(document.getElementById("root")!).render(<App />);
