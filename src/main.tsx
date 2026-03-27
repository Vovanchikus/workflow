import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./styles/global.scss";
import { gilroyFont } from "@/shared/fonts/fonts";

// apply font class to body (shimmed font module provides `variable`)
if (typeof document !== "undefined" && gilroyFont && gilroyFont.variable) {
  try {
    document.body.classList.add(
      gilroyFont.variable.replace(/[^a-z0-9_-]/gi, "-"),
    );
  } catch (e) {
    // ignore
  }
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
