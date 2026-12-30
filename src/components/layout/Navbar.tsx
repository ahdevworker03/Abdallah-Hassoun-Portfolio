import { useEffect, useRef, useState } from "react"
import { navLinks } from "../../data/navigation"
import useScrollSpy from "../../hooks/useScrollSpy"
import useTheme from "../../hooks/useTheme"

const mobile = window.matchMedia("(max-width:900px)")

export default function Navbar() {
  const [small, setSmall] = useState(mobile.matches)
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const current = useScrollSpy()
  const { theme, toggleTheme } = useTheme()
  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode"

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
        <a
          className="brand"
          aria-label="Abdallah Hassoun"
          href="#top"
          onClick={() => setOpen(false)}
        >
          <img src="/mark.svg" alt="" width="36" height="36" />
          <span>Abdallah Hassoun</span>
        </a>
        <button
          hidden={!small}
          id="toggle"
          type="button"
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
        <button
          className="theme-toggle"
          id="theme-toggle"
          type="button"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={toggleTheme}
        >
          <svg
            className="icon-moon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.9 13.5A9 9 0 0 1 10.5 3.1 9 9 0 1 0 20.9 13.5Z" />
            <path d="M17 3v4m-2-2h4" />
          </svg>
          <svg
            className="icon-sun"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" />
          </svg>
        </button>
      </div>
    </header>
  )
}
