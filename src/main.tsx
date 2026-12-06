import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import { PreferencesProvider } from "./state/Preferences"
import { ThemeProvider } from "./theme/ThemeProvider"
import "./styles/global.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <PreferencesProvider>
        <App />
      </PreferencesProvider>
    </ThemeProvider>
  </StrictMode>,
)
