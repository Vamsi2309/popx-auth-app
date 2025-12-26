import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { SessionManager } from "./assets/pages/Session.jsx";
import "./assets/styles/global.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <SessionManager>
      <App />
    </SessionManager>
  </BrowserRouter>
);
