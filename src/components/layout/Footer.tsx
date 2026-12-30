const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/ahdevworker03",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/ahdevworker03/",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/abdallahhassoun.dev/",
  },
]

export default function Footer() {
  return (
    <footer>
      <div className="inner bottom">
        <strong>Abdallah Hassoun</strong>
        <div>
          {socialLinks.map(({ label, url }) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </div>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
