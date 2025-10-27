import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MainLayout from "./assets/Layout/MainLayout.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MainLayout />
  </StrictMode>
);
