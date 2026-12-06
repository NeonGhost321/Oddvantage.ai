import { useTheme } from "../../theme/ThemeProvider"
import { Moon, Sun } from "../Icons"
import { IconButton } from "./IconButton"

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const target = theme === "dark" ? "light" : "dark"

  return (
    <IconButton className={`theme-toggle ${className}`.trim()} label={`Switch to ${target} theme`} onClick={toggleTheme}>
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </IconButton>
  )
}
