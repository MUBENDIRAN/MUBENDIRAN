import { projects } from '../data/portfolio'
import { Reveal } from './motion'

export default function Projects() {
  return (
    <section id="projects" className="section alt">
      <div className="wrap">
        <Reveal as="h2">Selected work</Reveal>
        <Reveal delay={0.05}>
          <p className="section-intro">Cloud systems, applied AI, and a filed patent.</p>
        </Reveal>
        <div className="project-list">
          {projects.map((p, i) => (
            <Reveal key={p.id} as="article" className={`project-row ${i % 2 ? 'flip' : ''}`} delay={0.04}>
              <div className="project-copy">
                <p className="project-index">{String(i + 1).padStart(2, '0')}</p>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {p.patent && <p className="patent-line">{p.patent}</p>}
                <div className="tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="card-links">
                  <a href={p.github} target="_blank" rel="noreferrer"><i className="fab fa-github"></i> Code</a>
                  <a href={p.demo} target="_blank" rel="noreferrer"><i className="fab fa-youtube"></i> Demo</a>
                </div>
              </div>
              <div className="project-frame">
                <img src={p.img} alt={p.alt} />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <a className="text-link more-link" href="https://github.com/MUBENDIRAN" target="_blank" rel="noreferrer">All projects on GitHub</a>
        </Reveal>
      </div>
    </section>
  )
}
