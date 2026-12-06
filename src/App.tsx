import { Splash } from "./components/Splash"
import { usePointerGlow } from "./hooks/usePointerGlow"
import { AppShell } from "./navigation/AppShell"
import { NavigationProvider } from "./navigation/NavigationProvider"

export default function App() {
  usePointerGlow()

  return (
    <>
      <Splash />
      <NavigationProvider>
        <AppShell />
      </NavigationProvider>
    </>
  )
}
