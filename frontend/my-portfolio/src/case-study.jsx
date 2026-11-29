import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import ProBusinessCloudPage from "./pages/ProBusinessCloud.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProBusinessCloudPage />
  </StrictMode>
);
