import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Gallery from "./Gallery.tsx";
import { LangProvider } from "./lang";
import { usePath } from "./router";

function Routes() {
  const path = usePath();
  return path === "/gallery" ? <Gallery /> : <App />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider>
      <Routes />
    </LangProvider>
  </StrictMode>
);
