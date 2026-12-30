import { useEffect, useRef } from "react"

const COLLISION_SELECTOR =
  "main p, main a, main button, main li, main input, main textarea, main h2, main h3, footer a, main label, main dd, main dt"

export default function ScrollToTop() {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const meterRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    let pending = false

    function updateTop() {
      const link = linkRef.current
      const meter = meterRef.current
      if (!link || !meter) return

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      meter.style.strokeDashoffset = String(100 * (1 - progress))

      const rect = link.getBoundingClientRect()
      let clear = window.scrollY > 350

      if (clear && window.innerWidth < 1320) {
        const elements = document.querySelectorAll<HTMLElement>(COLLISION_SELECTOR)
        for (const el of elements) {
          const box = el.getBoundingClientRect()
          if (box.right < rect.left - 4 || box.bottom < rect.top - 12 || box.top > rect.bottom + 4) {
            continue
          }
          let rects: DOMRect[]
          if (el.matches("button, input, textarea, a, li")) {
            rects = [box]
          } else {
            const range = document.createRange()
            range.selectNodeContents(el)
            rects = Array.from(range.getClientRects())
          }
          if (
            rects.some(
              (item) =>
                item.right > rect.left - 4 &&
                item.top < rect.bottom + 4 &&
                item.bottom > rect.top - 12,
            )
          ) {
            clear = false
            break
          }
        }
      }

      link.classList.toggle("visible", clear)
    }

    function scheduleUpdate() {
      if (pending) return
      pending = true
      requestAnimationFrame(() => {
        updateTop()
        pending = false
      })
    }

    function handleTransitionEnd(event: TransitionEvent) {
      if (event.propertyName === "grid-template-rows") {
        updateTop()
      }
    }

    updateTop()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)
    document.addEventListener("transitionend", handleTransitionEnd)

    return () => {
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      document.removeEventListener("transitionend", handleTransitionEnd)
    }
  }, [])

  return (
    <a ref={linkRef} className="to-top" href="#top" aria-label="Scroll to top">
      <svg className="meter" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          ref={meterRef}
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset="100"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 13 6-6 6 6m-6-6v12" />
      </svg>
    </a>
  )
}
