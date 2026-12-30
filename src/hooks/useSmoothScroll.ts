import { useEffect } from "react"

const CANCEL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
  "Tab",
])

export default function useSmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0

    function stopScroll() {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (CANCEL_KEYS.has(event.key)) {
        stopScroll()
      }
    }

    const pointerCancelEvents: Array<keyof WindowEventMap> = ["wheel", "touchstart", "pointerdown"]
    pointerCancelEvents.forEach((eventName) =>
      window.addEventListener(eventName, stopScroll, { passive: true }),
    )
    window.addEventListener("keydown", handleKeyDown, { passive: true })

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return
      }
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || !link.hash) return
      const target = document.getElementById(link.hash.slice(1))
      if (!target) return

      event.preventDefault()
      stopScroll()

      const hash = link.hash
      const destination = target

      try {
        history.replaceState(null, "", hash)
      } catch {
        // Ignore restricted history state updates.
      }
      if (!destination.hasAttribute("tabindex")) {
        destination.setAttribute("tabindex", "-1")
      }
      destination.focus({ preventScroll: true })

      const start = window.scrollY
      const headerHeight = document.querySelector("header")?.offsetHeight ?? 0
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const end =
        destination.id === "top"
          ? 0
          : Math.max(
              0,
              Math.min(
                maxScroll,
                start + destination.getBoundingClientRect().top - headerHeight - 12,
              ),
            )
      const distance = end - start
      const duration = motion.matches
        ? 0
        : Math.min(780, 270 + Math.sqrt(Math.abs(distance)) * 6)

      if (duration === 0 || Math.abs(distance) < 1) {
        window.scrollTo(0, end)
        return
      }

      const startTime = performance.now()

      function tick(now: number) {
        const t = Math.max(0, Math.min(1, (now - startTime) / duration))
        window.scrollTo(0, start + distance * (t * t * (3 - 2 * t)))
        if (t < 1) {
          frame = requestAnimationFrame(tick)
          return
        }
        frame = 0
      }

      frame = requestAnimationFrame(tick)
    }

    document.addEventListener("click", handleClick)
    return () => {
      stopScroll()
      document.removeEventListener("click", handleClick)
      pointerCancelEvents.forEach((eventName) => window.removeEventListener(eventName, stopScroll))
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])
}
