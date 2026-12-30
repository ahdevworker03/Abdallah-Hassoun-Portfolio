import { useEffect, useRef, useState } from "react"
import { navLinks } from "../../data/navigation"
import useScrollSpy from "../../hooks/useScrollSpy"

const mobile = window.matchMedia("(max-width:900px)")

export default function Navbar() {
  const [small, setSmall] = useState(mobile.matches)
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const current = useScrollSpy()
  useEffect(() => {
    function reset() {
      setSmall(mobile.matches)
      setOpen(false)
    }
    mobile.addEventListener("change", reset)
    return () => mobile.removeEventListener("change", reset)
  }, [])
  useEffect(() => {
    if (!open) return
    function outside(event: MouseEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener("click", outside)
    document.addEventListener("keydown", escape)
    return () => {
      document.removeEventListener("click", outside)
      document.removeEventListener("keydown", escape)
    }
  }, [open])
  return (
    <header
      ref={header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="inner bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img src="/mark.svg" alt="" />
          Abdallah Hassoun
        </a>
        <button
          hidden={!small}
          id="toggle"
          ref={toggle}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu
          <span />
        </button>
        <div className="nav-shell" data-open={!small || open}>
          <nav id="navigation" aria-label="Main" inert={small && !open}>
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={current === href.slice(1) ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
