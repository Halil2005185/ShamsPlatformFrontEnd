import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ScrollToTop from "./components/ScrollToTop";
import { CurrencyProvider } from "./context/CurrencyContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CurrencyProvider>   {/* 👈 MUST wrap everything */}
      <BrowserRouter>
        <ScrollToTop />
        <App />
      </BrowserRouter>
    </CurrencyProvider>
  </StrictMode>
);
