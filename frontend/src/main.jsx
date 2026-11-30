import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import "@fontsource-variable/manrope";
import App from "./App.jsx";
import "../style.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
