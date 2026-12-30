import { useEffect } from "react"

const REVEAL_SELECTOR = "#projects h2, .project, .split h2, .capability"

export default function useScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!("IntersectionObserver" in window) || motion.matches) return

    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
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
        targets.forEach((el) => el.classList.add("revealed"))
      }
    }
    motion.addEventListener("change", handleMotionChange)

    return () => {
      observer.disconnect()
      motion.removeEventListener("change", handleMotionChange)
    }
  }, [])
}
