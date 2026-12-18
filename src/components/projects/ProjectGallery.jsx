import { useEffect, useRef, useState } from 'react'
import { ProjectCard } from './ProjectCard'

const number = (value) => String(value).padStart(2, '0')

export function ProjectGallery({ projects, onOpen }) {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const rail = track.current
    function updatePosition() {
      const cards = Array.from(rail.children)
      const nearest = cards.reduce((best, card) =>
        Math.abs(card.offsetLeft - rail.scrollLeft) < Math.abs(best.offsetLeft - rail.scrollLeft)
          ? card : best, cards[0])
      if (nearest) setActive(cards.indexOf(nearest))
    }
    rail.addEventListener('scroll', updatePosition, { passive: true })
    const observer = new ResizeObserver(updatePosition)
    observer.observe(rail)
    updatePosition()
    return () => {
      rail.removeEventListener('scroll', updatePosition)
      observer.disconnect()
    }
  }, [])

  function goTo(index) {
    const rail = track.current
    const card = rail.children[index]
    if (card) rail.scrollTo({ left: card.offsetLeft })
  }

  return (
    <div className="project-gallery">
      <div className="gallery-menu">
        <h2 id="proyectos-title">Proyectos</h2>
        <ol className="gallery-index" aria-label="Índice de proyectos">
          {projects.map((project, index) => (
            <li key={project.id}>
              <a href={'#' + project.id} aria-current={index === active ? 'true' : undefined}>
                <span>{number(index + 1)}</span> {project.title}
              </a>
            </li>
          ))}
        </ol>
        <div className="gallery-controls">
          <span className="gallery-position" aria-live="polite">{number(active + 1)} / {number(projects.length)}</span>
          <button type="button" aria-label="Proyecto anterior" aria-controls="project-track"
            disabled={active === 0} onClick={() => goTo(active - 1)}>←</button>
          <button type="button" aria-label="Proyecto siguiente" aria-controls="project-track"
            disabled={active >= projects.length - 1} onClick={() => goTo(active + 1)}>→</button>
        </div>
      </div>
      <div className="project-track" id="project-track" ref={track}>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onOpen={onOpen} />
        ))}
      </div>
    </div>
  )
}
