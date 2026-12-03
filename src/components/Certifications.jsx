import { certifications } from '../data/portfolio'
import { InViewGroup, InViewItem, Reveal } from './motion'

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="wrap">
        <Reveal as="h2">Certificates</Reveal>
        <InViewGroup className="cert-grid" stagger={0.1}>
          {certifications.map(c => (
            <InViewItem key={c.alt} as="figure" className="cert-card">
              <img src={c.img} alt={c.alt} />
              <figcaption>{c.alt}</figcaption>
            </InViewItem>
          ))}
        </InViewGroup>
      </div>
    </section>
  )
}
