import { useEffect, useRef } from 'react'

export function InkPortrait({ image, name }) {
  const canvas = useRef(null)
  const portrait = useRef(null)

  useEffect(() => {
    const surface = canvas.current
    const button = portrait.current
    const hero = surface.closest('.hero')
    const context = surface.getContext('2d')
    if (!context) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let active = false
    let previous = null
    let frame = 0
    let cleanupTimer = 0
    let stains = []
    let width = 0
    let height = 0

    function resize() {
      surface.style.width = document.documentElement.clientWidth + 'px'
      surface.style.left = -hero.getBoundingClientRect().left + 'px'
      const rect = surface.getBoundingClientRect()
      width = rect.width
      height = rect.height
      stains = []
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      surface.width = Math.round(rect.width * scale)
      surface.height = Math.round(rect.height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      previous = null
    }

    function origin() {
      const bounds = surface.getBoundingClientRect()
      const rect = button.getBoundingClientRect()
      return { x: rect.left + rect.width / 2 - bounds.left, y: rect.top + rect.height / 2 - bounds.top }
    }

    function render(now) {
      frame = 0
      context.clearRect(0, 0, width, height)
      let growing = false
      for (const stain of stains) {
        const progress = Math.max(0, Math.min((now - stain.created) / 2400, 1))
        const spread = 1 - Math.pow(1 - progress, 3)
        const radius = stain.radius * (.25 + spread * 1.75)
        growing ||= progress < 1
        for (let layer = 0; layer < 3; layer += 1) {
          const size = radius * (1 - layer * .18)
          const wash = context.createRadialGradient(stain.x, stain.y, 0, stain.x, stain.y, size * 1.15)
          wash.addColorStop(0, 'rgba(0, 0, 0, 1)')
          wash.addColorStop(.55, 'rgba(0, 0, 0, .95)')
          wash.addColorStop(.85, 'rgba(0, 0, 0, .45)')
          wash.addColorStop(1, 'rgba(0, 0, 0, 0)')
          context.fillStyle = wash
          context.beginPath()
          for (let step = 0; step <= 40; step += 1) {
            const angle = step / 40 * Math.PI * 2
            const edge = 1 + .13 * Math.sin(angle * 3 + stain.seed)
              + .08 * Math.sin(angle * 7 - stain.seed)
              + .04 * Math.sin(angle * 11 + layer)
            const x = stain.x + Math.cos(angle) * size * edge
            const y = stain.y + Math.sin(angle) * size * edge * .85
            if (step === 0) context.moveTo(x, y)
            else context.lineTo(x, y)
          }
          context.closePath()
          context.fill()
        }
      }
      if (growing && !preference.matches) frame = requestAnimationFrame(render)
    }

    function stroke(from, to) {
      const distance = Math.hypot(to.x - from.x, to.y - from.y)
      const steps = Math.min(Math.ceil(distance / 18), 24)
      const created = performance.now()
      for (let step = 0; step <= steps; step += 1) {
        const fraction = steps ? step / steps : 0
        stains.push({
          x: from.x + (to.x - from.x) * fraction,
          y: from.y + (to.y - from.y) * fraction,
          radius: 20 + Math.random() * 18,
          seed: Math.random() * Math.PI * 2,
          created,
        })
      }
      stains = stains.slice(-80)
      if (!frame) frame = requestAnimationFrame(render)
    }

    function begin(event) {
      if (preference.matches) return
      clearTimeout(cleanupTimer)
      if (!active) {
        stains = []
        context.clearRect(0, 0, width, height)
      }
      active = true
      const bounds = surface.getBoundingClientRect()
      previous = event && (event.type === 'pointerenter' || event.detail > 0)
        ? { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
        : origin()
      stroke(previous, previous)
      surface.classList.add('is-painting')
    }

    function move(event) {
      if (preference.matches) return
      if (!active) begin(event)
      const rect = surface.getBoundingClientRect()
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      if (previous && Math.hypot(point.x - previous.x, point.y - previous.y) < 12) return
      stroke(previous ?? origin(), point)
      previous = point
    }

    function stop() {
      active = false
      previous = null
      surface.classList.remove('is-painting')
      clearTimeout(cleanupTimer)
      cleanupTimer = setTimeout(() => {
        cancelAnimationFrame(frame)
        frame = 0
        stains = []
        context.clearRect(0, 0, width, height)
      }, 2400)
    }

    function motionChanged() {
      stop()
      cancelAnimationFrame(frame)
      frame = 0
      if (preference.matches) surface.classList.remove('is-painting')
    }

    function spread(event) {
      if (preference.matches) return
      begin(event)
      const start = previous
      for (let line = 0; line < 5; line += 1) {
        stroke(start, { x: start.x - 100 - line * 70, y: start.y + (line - 2) * 38 })
      }
    }

    const observer = new ResizeObserver(resize)
    observer.observe(hero)
    hero.addEventListener('pointerenter', begin)
    hero.addEventListener('click', spread)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', stop)
    button.addEventListener('blur', stop)
    preference.addEventListener('change', motionChanged)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(cleanupTimer)
      observer.disconnect()
      hero.removeEventListener('pointerenter', begin)
      hero.removeEventListener('click', spread)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', stop)
      button.removeEventListener('blur', stop)
      preference.removeEventListener('change', motionChanged)
    }
  }, [])

  return (
    <>
      <canvas ref={canvas} className="portrait-ink" aria-hidden="true" />
      <button ref={portrait} type="button" className="portrait-frame" aria-label={'Extender acuarela desde el retrato de ' + name}>
        {image ? <img src={image} alt={'Foto de ' + name} /> : (
          <svg viewBox="0 0 200 240" fill="none" aria-hidden="true">
            <circle cx="100" cy="86" r="35" fill="currentColor" />
            <path d="M30 240v-38c0-40 26-67 70-67s70 27 70 67v38" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  )
}
