import { profile } from '../../data/profile'

export function Education() {
  return (
    <>
      <p><strong>{profile.title}</strong> · Egreso en {profile.graduationYear}</p>
      <p>{profile.institution} · {profile.campus}</p>
      <p>{profile.diplomaStatus}</p>
      <p className="education-item"><strong>Bachillerato completo</strong> · {profile.highSchoolYear}</p>
      {profile.languages.map(language => (
        <p className="education-item" key={language.name}>
          <strong>{language.name}</strong> · {language.level}
        </p>
      ))}
    </>
  )
}
