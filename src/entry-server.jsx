import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { PAGE_META, PAGE_META_AR } from "./data/pageMeta";

import Home from "./pages/Home/Home.jsx";
import Approach from "./pages/Approach/Approach.jsx";
import Capabilities from "./pages/Capabilities/Capabilities.jsx";
import Work from "./pages/Work/Work.jsx";
import Process from "./pages/Process/Process.jsx";
import StartProject from "./pages/StartProject/StartProject.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy.jsx";
import TermsAndConditions from "./pages/TermsAndConditions/TermsAndConditions.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

const PAGES = {
  "/": Home,
  "/approach": Approach,
  "/capabilities": Capabilities,
  "/work": Work,
  "/process": Process,
  "/start-project": StartProject,
  "/privacy-policy": PrivacyPolicy,
  "/terms-and-conditions": TermsAndConditions,
  "/404": NotFound,
};

export function render(path, lang = "en") {
  // Suspense is unnecessary during SSR because every page is imported eagerly.
  const html = renderToString(
    <App initialPath={path} initialLang={lang} ssrPages={PAGES} />
  );

  return {
    html,
    meta: (lang === "ar" ? PAGE_META_AR : PAGE_META)[path] || {},
  };
}
