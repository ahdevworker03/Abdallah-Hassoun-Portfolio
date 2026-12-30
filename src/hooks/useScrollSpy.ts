import { useEffect, useState } from "react"
import { navLinks } from "../data/navigation"

export default function useScrollSpy() {
  const [current, setCurrent] = useState("")
  useEffect(() => {
    const sections = navLinks.map(({ href }) => document.querySelector(href))
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const active = atEnd
        ? sections.at(-1)
        : sections.findLast((section) => section && section.getBoundingClientRect().top <= 115)
      setCurrent(active?.id ?? "")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])
  return current
}
