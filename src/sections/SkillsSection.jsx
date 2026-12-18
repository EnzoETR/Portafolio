import { Section } from '../components/ui/Section'
import { skillGroups } from '../data/profile'

export function SkillsSection() {
  return (
    <Section id="tecnologias" title="Tecnologías">
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul className="tags">
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
