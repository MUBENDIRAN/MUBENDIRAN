import { skillGroups } from '../data/portfolio'
import { InViewGroup, InViewItem, Reveal } from './motion'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal as="h2">Skills</Reveal>
        <InViewGroup className="skill-list">
          {skillGroups.map(group => (
            <InViewItem key={group.name} className="skill-row">
              <p className="skill-label">{group.name}</p>
              <p className="skill-items">{group.items.join(', ')}</p>
            </InViewItem>
          ))}
        </InViewGroup>
      </div>
    </section>
  )
}
