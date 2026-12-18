import { Section } from '../components/ui/Section'
import { ExternalLink } from '../components/ui/ExternalLink'
import { profile } from '../data/profile'

export function ContactSection() {
  const hasContact = profile.email || profile.phone || profile.github || profile.linkedin
  return (
    <Section id="contacto" title="Contacto">
      {hasContact ? (
        <div className="contact-grid">
          {profile.email && (
            <a className="contact-card" href={`mailto:${profile.email}`}>
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 20V4l9 7 9-7v16h-4V12l-5 4-5-4v8Z" />
              </svg>
              <span className="contact-label">Gmail</span>
              <span className="contact-value">{profile.email}</span>
              <span className="contact-arrow" aria-hidden="true">&#8599;</span>
            </a>
          )}
          <ExternalLink className="contact-card" href={profile.github}>
            <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.01-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15A10.7 10.7 0 0 1 12 6.17c.96 0 1.92.13 2.82.38 2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.12 2.98.72.78 1.15 1.78 1.15 3.01 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
            </svg>
            <span className="contact-label">GitHub</span>
            <span className="contact-value">{profile.github?.split('/').filter(Boolean).at(-1)}</span>
            <span className="contact-arrow" aria-hidden="true">&#8599;</span>
          </ExternalLink>
          {profile.phone && (
            <a className="contact-card" href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m8 3 3 5-3 3a15 15 0 0 0 5 5l3-3 5 3v3a2 2 0 0 1-2 2C10.2 21 3 13.8 3 5a2 2 0 0 1 2-2Z" />
              </svg>
              <span className="contact-label">Teléfono</span>
              <span className="contact-value">{profile.phone}</span>
              <span className="contact-arrow" aria-hidden="true">&#8599;</span>
            </a>
          )}
          <ExternalLink className="contact-card" href={profile.linkedin}>
            <span className="contact-icon" aria-hidden="true">in</span>
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">{profile.name}</span>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </ExternalLink>
        </div>
      ) : <p>Los enlaces de contacto estarán disponibles próximamente.</p>}
    </Section>
  )
}
