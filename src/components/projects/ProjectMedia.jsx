import { useEffect, useRef, useState } from 'react'

export function ProjectMedia({ project }) {
  const video = useRef(null)
  const [watching, setWatching] = useState(false)
  const [paused, setPaused] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const images = project.gallery ?? []

  useEffect(() => {
    const player = video.current
    if (!player || watching) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function updatePlayback() {
      if (preference.matches) player.pause()
      else player.play().catch(() => {})
    }
    updatePlayback()
    preference.addEventListener('change', updatePlayback)
    return () => {
      player.pause()
      preference.removeEventListener('change', updatePlayback)
    }
  }, [project.video, watching])

  return (
    <div className="project-media">
      {project.showCoverInDetails && project.image && (
        <figure className="capture-figure">
          <img className="capture-full" src={project.image} alt={project.imageAlt} loading="lazy" />
          {project.imageCaption && <figcaption>{project.imageCaption}</figcaption>}
        </figure>
      )}
      {project.video && (
        <div className={'simulator-film' + (watching ? ' simulator-film--watching' : '')}>
          <video key={watching ? 'player' : 'background'} ref={video} src={project.video}
            poster={project.image ?? undefined} muted={!watching} loop={!watching}
            controls={watching} autoPlay={watching} playsInline preload="metadata"
            aria-label={'Video de ' + project.title}
            onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
          <div className="film-controls">
            <button type="button" onClick={() => setWatching(!watching)}>
              {watching ? 'Volver al fondo' : 'Ver video con controles y sonido'}
            </button>
            {!watching && <button type="button" onClick={() => {
              if (video.current.paused) video.current.play().catch(() => {})
              else video.current.pause()
            }}>{paused ? 'Reproducir fondo' : 'Pausar fondo'}</button>}
          </div>
        </div>
      )}
      {images.length > 0 && (
        <details className="project-captures">
          <summary>Ver imágenes ({images.length})</summary>
          <figure className="capture-figure">
            <img className="capture-full" src={images[activeImage].src} alt={images[activeImage].alt} loading="lazy" />
            <figcaption aria-live="polite">{images[activeImage].alt}</figcaption>
          </figure>
          <div className="capture-thumbnails" aria-label="Seleccionar imagen">
            {images.map((item, index) => (
              <button type="button" key={item.src} aria-label={item.alt}
                aria-pressed={activeImage === index} onClick={() => setActiveImage(index)}>
                <img src={item.src} alt="" loading="lazy" />
                <span>{item.alt}</span>
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
