import { InViewGroup, InViewItem, Reveal } from './motion'

const rows = [
  { label: 'Email', value: 'mubemubendiran@gmail.com', href: 'mailto:mubemubendiran@gmail.com' },
  { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
  { label: 'LinkedIn', value: 'mubendiran-k', href: 'https://www.linkedin.com/in/mubendiran-k/' },
  { label: 'GitHub', value: 'MUBENDIRAN', href: 'https://github.com/MUBENDIRAN' },
  { label: 'YouTube', value: '@MUBENDIRAN', href: 'https://www.youtube.com/@MUBENDIRAN' },
]

export default function Contact() {
  return (
    <section id="contact" className="section alt">
      <div className="wrap">
        <Reveal as="h2">Contact</Reveal>
        <Reveal delay={0.05}>
          <p className="contact-intro">Open to backend and AI roles, internships, and collaborations.</p>
        </Reveal>
        <InViewGroup className="contact-list" stagger={0.06}>
          {rows.map(row => (
            <InViewItem
              key={row.label}
              as={row.href ? 'a' : 'div'}
              className="contact-row"
              {...(row.href ? {
                href: row.href,
                target: row.href.startsWith('http') ? '_blank' : undefined,
                rel: row.href.startsWith('http') ? 'noreferrer' : undefined,
              } : {})}
            >
              <p className="contact-label">{row.label}</p>
              <p className="contact-value">{row.value}</p>
            </InViewItem>
          ))}
        </InViewGroup>
      </div>
    </section>
  )
}
