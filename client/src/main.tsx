import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ThemeProvider } from "./providers/theme-provider";
import { initializeTheme } from "./theme/theme-utils";

// Initialize theme immediately on script execution to prevent FOUC
initializeTheme();

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <ThemeProvider defaultTheme="system">
        <App />
      </ThemeProvider>
    </GoogleOAuthProvider>
  </StrictMode>,
);
