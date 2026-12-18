import { useEffect, useRef, useState } from 'react'
import { ProjectGallery } from '../components/projects/ProjectGallery'
import { ExternalLink } from '../components/ui/ExternalLink'
import { ProjectPreview } from '../components/projects/ProjectPreview'
import { ProjectMedia } from '../components/projects/ProjectMedia'
import { projects } from '../data/projects'

export function ProjectsSection() {
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (!selected) return
    const element = dialog.current
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
    }
  }, [selected])

  return (
    <section id="proyectos" className="projects-section" aria-labelledby="proyectos-title">
      <div className="container">
        <ProjectGallery projects={projects} onOpen={setSelected} />
      </div>
      <dialog ref={dialog} data-project={selected?.id} className={'project-dialog' + (selected?.embeddedDemo || selected?.showCoverInDetails || selected?.video || selected?.gallery?.length ? ' project-dialog--website' : '')} onClose={(event) => {
        // Un evento de cierre anterior puede llegar una vez abierta la siguiente ficha.
        if (event.target === event.currentTarget && !event.currentTarget.open) setSelected(null)
      }} onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect()
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setSelected(null)
        }
      }} aria-labelledby={selected ? 'project-dialog-title' : undefined}>
        {selected && (
          <>
            <div className="dialog-top">
              <p className="eyebrow">{[selected.category, selected.year].filter(Boolean).join(' · ')}</p>
              <button className="close-button" onClick={() => setSelected(null)} aria-label="Cerrar detalles" autoFocus>&times;</button>
            </div>
            <h2 id="project-dialog-title">{selected.title}</h2>
            {selected.embeddedDemo && <ProjectPreview key={selected.id} project={selected} />}
            <p className="dialog-description">{selected.contribution} {selected.description}</p>
            <p>{selected.details}</p>
            {selected.accessNote && <p className="project-access-note">{selected.accessNote}</p>}
            <ul className="tags" aria-label="Tecnologías">{selected.technologies.map((item) => <li key={item}>{item}</li>)}</ul>
            <ProjectMedia key={selected.id + '-media'} project={selected} />
            {(selected.repositoryUrl || (selected.demoUrl && !selected.embeddedDemo)) && <div className="link-list"><ExternalLink href={selected.repositoryUrl}>Ver código ↗</ExternalLink><ExternalLink href={selected.demoUrl}>Abrir demo ↗</ExternalLink></div>}
          </>
        )}
      </dialog>
    </section>
  )
}
