import { navigation, profile } from '../../data/profile'

export function Header() {
  return (
    <header className="site-header container">
      <a className="brand" href="#inicio" aria-label={profile.name + ', inicio'}>et<span aria-hidden="true">.</span></a>
      <nav aria-label="Navegación principal">
        <ul className="navigation">
          {navigation.filter(({ id }) => id !== 'inicio').map(({ id, label }) => (
            <li key={id}><a href={'#' + id}>{label}</a></li>
          ))}
          <li><a className="cv-link" href="./cv.html">Ver CV <span aria-hidden="true">→</span></a></li>
        </ul>
      </nav>
    </header>
  )
}
export function Footer() {
  return (
    <footer className="site-footer container">
      <small>© {new Date().getFullYear()} {profile.name}</small>
      <a href="#inicio">Volver arriba ↑</a>
    </footer>
  )
}
