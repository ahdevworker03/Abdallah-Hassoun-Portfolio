const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/ahdevworker03",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1 5.63 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/ahdevworker03/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M5.5 3A2.5 2.5 0 1 0 5.5 8 2.5 2.5 0 0 0 5.5 3ZM3.5 10h4v11h-4ZM10 10h3.8v1.5h.1c.5-.9 1.8-1.8 3.5-1.8 3.8 0 4.1 2.4 4.1 5.5V21h-4v-5.1c0-1.3 0-2.8-1.8-2.8s-1.9 1.3-1.9 2.7V21H10Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/abdallahhassoun.dev/",
    icon: (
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
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer>
      <div className="inner bottom">
        <strong>Abdallah Hassoun</strong>
        <span className="footer-role">Software &amp; Automation</span>
        <div className="socials">
          {socialLinks.map(({ label, url, icon }) => (
            <a
              key={url}
              aria-label={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {icon}
            </a>
          ))}
        </div>
        <span className="copyright">© 2026 Abdallah Hassoun</span>
      </div>
    </footer>
  )
}
