import { Section } from '../components/ui/Section'
import { profile } from '../data/profile'
import { Education } from '../components/ui/Education'

export function AboutSection() {
  return (
    <Section id="sobre-mi" title="Sobre mí">
      <div className="about-grid">
        <div className="reading-width">
          <p>{profile.about}</p>
          <p>{profile.portfolio}</p>
          <div className="link-list">
            <a href="./cv.html">Ver currículum</a>
            {profile.resumeUrl && <a href={profile.resumeUrl} download>Descargar CV (PDF) <span aria-hidden="true">↓</span></a>}
          </div>
        </div>
        <div className="education">
          <h3>Formación e idiomas</h3>
          <Education />
        </div>
      </div>
    </Section>
  )
}
