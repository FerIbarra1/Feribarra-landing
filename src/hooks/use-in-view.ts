import { useEffect, useRef, useState } from "react"

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

export function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null)
  // Starts false on server and client alike (the HTML is pre-rendered, so the
  // first client render must match it). Reduced-motion users don't see a frame
  // of the un-animated state anyway: `.reveal { opacity: 0 }` only exists inside
  // `prefers-reduced-motion: no-preference` (see globals.css).
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      setInView(true)
      return
    }

    // threshold 0 + a negative rootMargin, not threshold > 0: the ratio is
    // intersected area ÷ target area, so an element taller than ~2.5 viewports
    // can never reach a positive threshold and would stay at opacity 0 forever.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once])

  return { ref, inView }
}
