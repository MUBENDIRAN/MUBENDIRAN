const socials = [
  { href: 'https://github.com/MUBENDIRAN', icon: 'fab fa-github', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/mubendiran-k/', icon: 'fab fa-linkedin', label: 'LinkedIn' },
  { href: 'https://www.youtube.com/@MUBENDIRAN', icon: 'fab fa-youtube', label: 'YouTube' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>© {year} Mubendiran K</p>
        <div className="socials">
          {socials.map(s => (
            <a key={s.href} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
              <i className={s.icon}></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
