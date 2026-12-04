import { useEffect, useRef, useState } from "react"

/**
 * Dice si un bloque está en pantalla y la pestaña visible. Los loops CSS leen
 * `data-live="false"` (ver globals.css) y se pausan: ninguna animación infinita
 * corre fuera de la vista.
 */
export function useLive<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [onScreen, setOnScreen] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      rootMargin: "80px 0px",
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onChange = () => setTabVisible(!document.hidden)
    document.addEventListener("visibilitychange", onChange)
    return () => document.removeEventListener("visibilitychange", onChange)
  }, [])

  return { ref, live: onScreen && tabVisible }
}
