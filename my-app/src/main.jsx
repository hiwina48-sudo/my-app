import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
//import App from './App.jsx'
//import Product from "./product";

import Port from "./Port";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Port />
  </StrictMode>,
);
