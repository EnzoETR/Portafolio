import { ProjectArtwork } from './ProjectArtwork'

export function ProjectCard({ project, index, onOpen }) {
  function openDetails(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onOpen(project)
  }

  return (
    <article id={project.id} className={'project project--' + index} aria-labelledby={project.id + '-title'}>
      <a className="project-tile" href={'./cv.html#' + project.id} onClick={openDetails}
        aria-haspopup="dialog" aria-label={'Ver detalles de ' + project.title}>
        <span className="tile-top"><span>Proyecto / {String(index + 1).padStart(2, '0')}</span><span aria-hidden="true">↗</span></span>
        {project.image
          ? <img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" />
          : <ProjectArtwork variant={project.artwork ?? index % 3} />}
        <span className="tile-bottom"><span>{project.category}</span><span aria-hidden="true">+</span></span>
      </a>
      <div className="project-caption">
        <div className="project-name">
          <h3 id={project.id + '-title'}>{project.title}</h3>
          {project.year && <time dateTime={project.year}>{project.year}</time>}
        </div>
        <p>{project.contribution} {project.description}</p>
        <p className="project-stack">{project.technologies.join(' / ')}</p>
      </div>
    </article>
  )
}
