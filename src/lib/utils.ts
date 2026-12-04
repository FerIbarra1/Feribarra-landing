import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// tailwind-merge no conoce los tamaños de texto ni los radios definidos en
// @theme (globals.css). Sin esto toma `text-small` por un color y descarta
// `text-accent-ink` o `text-bg` al fusionar clases, y deja que `rounded-btn` y
// `rounded-full` compitan por orden de CSS. Mantener en sincronía con @theme.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["btn", "card", "chip"],
    },
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "h2",
            "h2-sm",
            "closing",
            "h3-lg",
            "h3",
            "h4",
            "lead",
            "body",
            "small",
            "stat",
            "label",
            "chip",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
