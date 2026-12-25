import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import "./index.css";

const raiz = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
