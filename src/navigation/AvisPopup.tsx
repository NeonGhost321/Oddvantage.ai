import { ModalTransition, Pressable } from "../motion"
import { useNavigation } from "./NavigationProvider"

export function AvisPopup() {
  const { avisOpen, setAvisOpen, navigate } = useNavigation()

  return (
    <ModalTransition
      open={avisOpen}
      onClose={() => setAvisOpen(false)}
      title="AVIS Intelligence"
      eyebrow="AI assistant"
    >
      <p>
        Ask about a fixture, compare two sides, explain a selection or summarise availability. Scroll down until the navbar shrinks, then press and hold it to chat or upload screenshots.
      </p>
      <p className="avis-popup__note">
        No AI model, live sports feed or screenshot upload is connected in this build. The hold gesture, modal and Android back behaviour are active; generated answers will only appear when a real backend is specified.
      </p>
      <div className="avis-popup__actions">
        <Pressable size="sm" onClick={() => { setAvisOpen(false); navigate("avis-intelligence") }}>Open AVIS page</Pressable>
        <Pressable variant="primary" size="sm" onClick={() => setAvisOpen(false)}>Close</Pressable>
      </div>
    </ModalTransition>
  )
}
