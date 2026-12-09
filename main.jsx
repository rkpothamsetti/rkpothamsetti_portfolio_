import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "sonner";
import Home from "./pages/home.jsx";
import { ThemeProvider } from "./components/portfolio/ThemeContext.jsx";
import "./global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <Home />
      <Toaster theme="dark" richColors position="bottom-right" />
    </ThemeProvider>
  </React.StrictMode>
);
