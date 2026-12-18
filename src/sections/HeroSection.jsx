import { profile } from '../data/profile'
import { InkPortrait } from '../components/ui/InkPortrait'

export function HeroSection() {
  return (
    <section id="inicio" className="hero container" aria-labelledby="inicio-title">
      <div className="hero-topline">
        <p className="eyebrow">{profile.role}</p>
      </div>
      <div className="hero-heading">
        <div className="hero-identity">
          <h1 id="inicio-title">{profile.name}<span className="title-dot" aria-hidden="true">.</span></h1>
          <p><strong>{profile.title}</strong> · UTEC {profile.graduationYear}<br />{profile.introduction}</p>
        </div>
        <InkPortrait image={profile.image} name={profile.name} />
      </div>
    </section>
  )
}
