import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";

import "./styles/global.css";
import "./styles/scrollbar.css";

import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Toaster
  position="top-right"
  reverseOrder={false}
  gutter={12}
  toastOptions={{
    duration: 2500,

    style: {
      borderRadius: "18px",
      background: "#ffffff",
      color: "#1F2937",
      fontWeight: 600,
      padding: "16px",
      boxShadow:
        "0 12px 35px rgba(0,0,0,.15)",
    },

    success: {
      iconTheme: {
        primary: "#22c55e",
        secondary: "#fff",
      },
    },

    error: {
      iconTheme: {
        primary: "#ef4444",
        secondary: "#fff",
      },
    },
  }}
/>
    <App />
  </StrictMode>
);