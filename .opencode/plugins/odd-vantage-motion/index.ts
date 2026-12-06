import { Plugin } from "@opencode/plugin"

const projectNote = [
  "ODD-Vantage landing page conventions (theme extracted from https://oddvantage.lovable.app):",
  "- Use motion/react for scroll reveals and layout transitions; CSS keyframes only for ambient loops.",
  "- All animations must honor prefers-reduced-motion.",
  "- Palette: lime #bef53e (primary), amber #e3b46a (accent), teal #6fd3c4 / violet #b39bf0 (data tiers), on charcoal #16181c.",
  "- Logo: ODD mark/lockup are CSS masks from the reference PNG assets; launcher icon is lime ODD on #16181c.",
  "- Glow is a blurred layer behind content, never behind body copy. Keep one dominant hue per section.",
  "- Any odds, probabilities, accuracy, or user numbers in the UI are illustrative demo data and must be labeled as such.",
  "- Copy should use the reference voice: concise, evidence-led, honest about uncertainty; disclaimer: 18+ · Research and estimates only, never guaranteed outcomes. Bet responsibly.",
].join("\n")

export default Plugin.define({
  id: "odd-vantage-motion",
  setup(ctx) {
    void ctx.session.hook("context", (event) => {
      event.system.push({ type: "text", text: projectNote })
    })

    void ctx.command.transform((editor) => {
      editor.add({
        name: "motion-check",
        description: "Audit the landing page animation system and reduced-motion coverage",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: [
              "Audit this landing page with the motion-design and landing-audit skills.",
              "Check every animated element, reduced-motion handling, interactive feedback states, and glow balance.",
              "Report PASS/FIX with file:line references, then fix the small issues.",
              prompt.text,
            ]
              .filter(Boolean)
              .join("\n\n"),
            delivery,
          })
        },
      })

      editor.add({
        name: "glow-polish",
        description: "Apply restrained reference-theme glow accents to the current page or a named section",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: [
              "Use the glow-system skill to add or refine subtle color-glow accents.",
              "Target: " + (prompt.text.trim() || "the whole landing page"),
              "Use lime as the dominant hue with amber as a secondary accent; keep one dominant hue per section, use blurred layers, preserve text contrast, and respect reduced motion.",
            ].join("\n"),
            delivery,
          })
        },
      })
    })

    void ctx.tool.transform((editor) => {
      editor.add({
        name: "oddvantage_tokens",
        description: "Return the ODD-Vantage reference color, motion, and glow design tokens",
        input: {
          type: "object",
          properties: {
            group: {
              type: "string",
              enum: ["all", "color", "motion", "glow"],
              description: "Which token group to return",
            },
          },
          additionalProperties: false,
        },
        execute: async (input) => {
          const tokens = {
            color: {
              ink: "#16181c",
              inkDeep: "#101216",
              surface: "#1c1f24",
              lime: "#bef53e",
              amber: "#e3b46a",
              teal: "#6fd3c4",
              violet: "#b39bf0",
              red: "#ef6b5a",
              text: "#f2f4f0",
              muted: "#9aa0a6",
            },
            motion: {
              instant: "140ms",
              fast: "200ms",
              base: "320ms",
              slow: "600ms",
              easeOut: "cubic-bezier(0.22, 1, 0.36, 1)",
              easeUI: "cubic-bezier(0.2, 0.8, 0.2, 1)",
              revealY: "18px",
              staggerStep: "0.07s",
            },
            glow: {
              lime: "rgba(190, 245, 62, 0.32)",
              amber: "rgba(227, 180, 106, 0.28)",
              teal: "rgba(111, 211, 196, 0.26)",
              blur: "28-100px",
              layers: "core + halo + parent spill",
            },
          }
          const group = (input as { group?: string }).group ?? "all"
          const picked =
            group === "all" ? tokens : { [group]: (tokens as Record<string, unknown>)[group] }
          return { content: JSON.stringify(picked, null, 2) }
        },
      })
    })
  },
})
