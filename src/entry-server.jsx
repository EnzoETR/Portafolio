import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { Curriculum } from './Curriculum'
import { profile, skillGroups } from './data/profile'
import { projects } from './data/projects'

function profilePage(title, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: title,
    description,
    inLanguage: 'es-UY',
    mainEntity: {
      '@type': 'Person',
      '@id': '#enzo-torres',
      name: profile.name,
      description: profile.title + ' · Egreso en ' + profile.graduationYear + '. ' +
        profile.diplomaStatus + '. ' + profile.about,
      jobTitle: profile.role,
      email: profile.email,
      telephone: profile.phone,
      sameAs: [profile.github, profile.linkedin].filter(Boolean),
      alumniOf: { '@type': 'CollegeOrUniversity', name: profile.institution },
      knowsLanguage: profile.languages.map(language => language.name),
      knowsAbout: skillGroups.flatMap(group => group.items),
    },
    hasPart: projects.map(project => ({
      '@type': 'CreativeWork',
      '@id': '#' + project.id,
      name: project.title,
      description: [project.contribution, project.description].filter(Boolean).join(' '),
      genre: project.category,
      dateModified: project.year,
      contributor: { '@id': '#enzo-torres' },
      keywords: project.technologies,
    })),
  }
}

export function renderPage(isCV) {
  const title = [isCV && 'CV', profile.name, profile.role, profile.title].filter(Boolean).join(' | ')
  const description = profile.name + ', ' + profile.title + '. ' + profile.introduction + ' ' +
    'Proyectos de planificación docente con ANEP, simulación de conducción y gestión de pedidos.'
  const json = JSON.stringify(profilePage(title, description)).replaceAll('<', '\\u003c')
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={profile.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="profile" />
      <meta property="og:locale" content="es_UY" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </>,
  )
  const body = isCV ? renderToStaticMarkup(<Curriculum />) : renderToString(<App />)
  return { head, body }
}
