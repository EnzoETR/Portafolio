import { profile, skillGroups } from './data/profile'
import { projects } from './data/projects'
import { Education } from './components/ui/Education'

export function Curriculum() {
  return (
    <>
      <nav aria-label="Currículum">
        <a href="./"><span aria-hidden="true">←</span> Portafolio</a>
        {profile.resumeUrl && <a href={profile.resumeUrl} download>Descargar CV (PDF) <span aria-hidden="true">↓</span></a>}
      </nav>
      <main>
        <header>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role} · Egresado de UTEC</p>
          <address>
            <a href={'mailto:' + profile.email}>{profile.email}</a>
            <a href={'tel:' + profile.phone.replaceAll(' ', '')}>{profile.phone}</a>
            {[profile.github, profile.linkedin].filter(Boolean).map(url =>
              <a key={url} href={url}>{url.replace('https://', '')}</a>
            )}
          </address>
        </header>
        <section>
          <h2>Perfil profesional</h2>
          <p>{profile.about}</p>
        </section>
        <section>
          <h2>Formación e idiomas</h2>
          <Education />
        </section>
        <section>
          <h2>Pasantía y proyectos académicos</h2>
          {projects.map(project => (
            <article id={project.id} key={project.id}>
              <h3>{project.title} <span>· {[project.category, project.year].filter(Boolean).join(' · ')}</span></h3>
              <p>{project.contribution} {project.description}</p>
              <p className="stack">{project.technologies.join(' · ')}</p>
            </article>
          ))}
        </section>
        <section>
          <h2>Habilidades técnicas</h2>
          {skillGroups.map(group => (
            <p key={group.title}><strong>{group.title}</strong> · {group.items.join(', ')}</p>
          ))}
        </section>
      </main>
    </>
  )
}
