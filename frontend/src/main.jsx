import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app.jsx";
import "./app/globals.css";

// import.meta.env.BASE_URL is "/ISM/" on GitHub Pages (set via vite base)
// and "/" in local dev, so routes match correctly in both environments.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
