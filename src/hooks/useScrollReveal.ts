import { useEffect } from "react"

const REVEAL_SELECTOR = "#projects h2, .project, .split h2, .capability"

export default function useScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!("IntersectionObserver" in window) || motion.matches) return

    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))
    if (targets.length === 0) return

    const timers = new Set<number>()

    function clearRevealClasses(el: Element) {
      el.classList.remove("reveal-pending", "revealed")
    }

    function finishReveal(el: Element) {
      el.classList.add("revealed")
      let cleaned = false
      const cleanup = () => {
        if (cleaned) return
        cleaned = true
        el.removeEventListener("transitionend", onTransitionEnd)
        window.clearTimeout(fallbackTimer)
        timers.delete(fallbackTimer)
        clearRevealClasses(el)
      }
      const onTransitionEnd = (event: Event) => {
        const transitionEvent = event as TransitionEvent
        if (
          transitionEvent.target === el &&
          (transitionEvent.propertyName === "opacity" ||
            transitionEvent.propertyName === "translate")
        ) {
          cleanup()
        }
      }
      el.addEventListener("transitionend", onTransitionEnd)
      const fallbackTimer = window.setTimeout(cleanup, 650)
      timers.add(fallbackTimer)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            finishReveal(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.07 },
    )

    targets.forEach((el) => {
      el.classList.add("reveal-pending")
      observer.observe(el)
    })

    function handleMotionChange(event: MediaQueryListEvent) {
      if (event.matches) {
        observer.disconnect()
        timers.forEach((id) => window.clearTimeout(id))
        timers.clear()
        targets.forEach((el) => clearRevealClasses(el))
      }
    }
    motion.addEventListener("change", handleMotionChange)

    return () => {
      observer.disconnect()
      timers.forEach((id) => window.clearTimeout(id))
      timers.clear()
      motion.removeEventListener("change", handleMotionChange)
    }
  }, [])
}
