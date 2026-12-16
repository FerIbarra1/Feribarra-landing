import { useEffect, useState } from "react"

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

// rAF + easing maths writing state is the only workable approach here —
// element.animate() can't tween a number. `tabular-nums` on the element stops
// the digits from reflowing as they change. `delay` staggers sibling counters.
export function useCountUp(
  target: number,
  active: boolean,
  duration = 1200,
  delay = 0,
) {
  // The pre-rendered HTML carries the real number (crawlers read it), so the
  // first render shows `target`. Once mounted, the counter drops to 0 and counts
  // up when it scrolls into view; the block is still at opacity 0 until then.
  const [value, setValue] = useState(target)

  useEffect(() => {
    if (!prefersReducedMotion()) setValue(0)
  }, [])

  useEffect(() => {
    if (!active) return
    if (prefersReducedMotion()) {
      setValue(target)
      return
    }

    let frame = 0
    const start = performance.now() + delay

    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1)
      // ease-out-quiet, matching --ease-out-quiet.
      const eased = 1 - Math.pow(1 - t, 4)
      setValue(Math.round(target * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, active, duration, delay])

  return value
}
