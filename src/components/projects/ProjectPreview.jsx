import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from '../ui/ExternalLink'

export function ProjectPreview({ project }) {
  const [showWebsite, setShowWebsite] = useState(false)
  const viewer = useRef(null)

  useEffect(() => {
    if (!showWebsite) return
    const element = viewer.current
    element.showModal()
    return () => element.close()
  }, [showWebsite])

  return (
    <div className="project-preview">
      <button type="button" className="preview-button" onClick={() => setShowWebsite(true)}
        aria-haspopup="dialog" aria-controls="project-website-viewer">
        Ver página <span aria-hidden="true">&#8599;</span>
      </button>
      <dialog ref={viewer} id="project-website-viewer" className="website-dialog"
        aria-labelledby="website-viewer-title" onClose={(event) => {
          event.stopPropagation()
          if (!event.currentTarget.open) setShowWebsite(false)
        }}
        onClick={(event) => {
          event.stopPropagation()
          if (event.target === event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect()
            if (event.clientX < rect.left || event.clientX > rect.right ||
              event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close()
          }
        }}>
        {showWebsite && (
          <>
            <header className="website-toolbar">
              <h3 id="website-viewer-title">{project.title}</h3>
              <div className="website-actions">
                <ExternalLink href={project.demoUrl}>Abrir en otra pestaña &#8599;</ExternalLink>
                <button type="button" className="close-button" onClick={() => viewer.current.close()}
                  aria-label="Cerrar página" autoFocus>&times;</button>
              </div>
            </header>
            <iframe className="project-website" src={project.demoUrl}
              title={project.title + ' — sitio web'} referrerPolicy="no-referrer" />
          </>
        )}
      </dialog>
    </div>
  )
}
