import { useEffect, useRef } from 'react'
import './custom-cursor.css'

const DEFAULT_LIGHT_X = '78%'
const DEFAULT_LIGHT_Y = '38%'

export function CustomCursor() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let removePointerTracking = () => {}

    const enable = () => {
      if (!pointerQuery.matches || motionQuery.matches) return

      let targetX = 0
      let targetY = 0
      let currentX = 0
      let currentY = 0
      let frame = 0
      let active = false
      let hovered: Element | null = null
      let magnetic: HTMLElement | null = null
      let projectVisual: HTMLElement | null = null
      let capabilityGroup: HTMLElement | null = null
      let hero: HTMLElement | null = null

      const resetMagnetic = () => {
        magnetic?.style.setProperty('--mag-x', '0px')
        magnetic?.style.setProperty('--mag-y', '0px')
        magnetic = null
      }

      const resetProjectVisual = () => {
        projectVisual?.style.setProperty('--visual-x', '0px')
        projectVisual?.style.setProperty('--visual-y', '0px')
        projectVisual = null
      }

      const resetCapabilityGroup = () => {
        capabilityGroup?.style.setProperty('--skill-x', '0px')
        capabilityGroup?.style.setProperty('--skill-y', '0px')
        capabilityGroup = null
      }

      const resetHero = () => {
        hero?.style.setProperty('--pointer-x', DEFAULT_LIGHT_X)
        hero?.style.setProperty('--pointer-y', DEFAULT_LIGHT_Y)
        hero?.style.setProperty('--drift-x', '0px')
        hero?.style.setProperty('--drift-y', '0px')
        hero = null
      }

      const updateHover = (element: Element | null) => {
        const project = element?.closest('.project-entry') ?? null
        const capability = element?.closest<HTMLElement>('.capability-group') ?? null
        const control = element?.closest('a, button, [role="button"]') ?? null
        const nextTarget = project ?? capability ?? control
        if (nextTarget !== hovered) {
          hovered = nextTarget
          layer.dataset.state = project ? 'project' : capability ? 'capability' : control?.matches('button, .button') ? 'button' : control ? 'link' : 'default'
        }

        const nextMagnetic = element?.closest<HTMLElement>('.site-nav a, .hero__button, .hero__contact, .hero__edge--right, .contact-cta, .contact-socials a, .site-footer__nav a, .site-footer__back-top, button') ?? null
        if (nextMagnetic !== magnetic) {
          resetMagnetic()
          magnetic = nextMagnetic
        }

        const nextVisual = project ? element?.closest<HTMLElement>('.project-visual') ?? null : null
        if (nextVisual !== projectVisual) {
          resetProjectVisual()
          projectVisual = nextVisual
        }

        if (capability !== capabilityGroup) {
          resetCapabilityGroup()
          capabilityGroup = capability
        }

        const nextHero = element?.closest<HTMLElement>('.hero') ?? null
        if (nextHero !== hero) {
          resetHero()
          hero = nextHero
        }
      }

      const animate = () => {
        const dx = targetX - currentX
        const dy = targetY - currentY
        currentX += dx * 0.22
        currentY += dy * 0.22
        if (Math.abs(dx) < 0.2) currentX = targetX
        if (Math.abs(dy) < 0.2) currentY = targetY

        layer.style.setProperty('--cursor-x', `${currentX}px`)
        layer.style.setProperty('--cursor-y', `${currentY}px`)
        layer.style.setProperty('--light-x', `${currentX}px`)
        layer.style.setProperty('--light-y', `${currentY}px`)

        if (magnetic) {
          const bounds = magnetic.getBoundingClientRect()
          magnetic.style.setProperty('--mag-x', `${Math.max(-5, Math.min(5, (currentX - bounds.left - bounds.width / 2) * 0.12))}px`)
          magnetic.style.setProperty('--mag-y', `${Math.max(-5, Math.min(5, (currentY - bounds.top - bounds.height / 2) * 0.12))}px`)
        }

        if (projectVisual) {
          const bounds = projectVisual.getBoundingClientRect()
          projectVisual.style.setProperty('--visual-x', `${((currentX - bounds.left) / bounds.width - 0.5) * 7}px`)
          projectVisual.style.setProperty('--visual-y', `${((currentY - bounds.top) / bounds.height - 0.5) * 7}px`)
        }

        if (capabilityGroup) {
          const bounds = capabilityGroup.getBoundingClientRect()
          capabilityGroup.style.setProperty('--skill-x', `${((currentX - bounds.left) / bounds.width - 0.5) * 5}px`)
          capabilityGroup.style.setProperty('--skill-y', `${((currentY - bounds.top) / bounds.height - 0.5) * 3}px`)
        }

        if (hero) {
          const bounds = hero.getBoundingClientRect()
          const x = currentX - bounds.left
          const y = currentY - bounds.top
          hero.style.setProperty('--pointer-x', `${x}px`)
          hero.style.setProperty('--pointer-y', `${y}px`)
          hero.style.setProperty('--drift-x', `${(x / bounds.width - 0.5) * 12}px`)
          hero.style.setProperty('--drift-y', `${(y / bounds.height - 0.5) * 10}px`)
        }

        if (active && (Math.abs(targetX - currentX) >= 0.2 || Math.abs(targetY - currentY) >= 0.2)) {
          frame = window.requestAnimationFrame(animate)
        } else {
          frame = 0
        }
      }

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return
        if (!active) {
          currentX = event.clientX
          currentY = event.clientY
        }
        targetX = event.clientX
        targetY = event.clientY
        active = true
        layer.classList.add('is-active')
        document.body.classList.add('has-custom-cursor')
        updateHover(event.target instanceof Element ? event.target : null)
        if (!frame) frame = window.requestAnimationFrame(animate)
      }

      const stop = () => {
        active = false
        layer.classList.remove('is-active')
        layer.dataset.state = 'default'
        hovered = null
        resetMagnetic()
        resetProjectVisual()
        resetCapabilityGroup()
        resetHero()
        if (frame) window.cancelAnimationFrame(frame)
        frame = 0
      }

      const onPointerOut = (event: PointerEvent) => {
        if (event.relatedTarget === null) stop()
      }

      document.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('pointerout', onPointerOut, { passive: true })
      window.addEventListener('blur', stop)
      removePointerTracking = () => {
        stop()
        document.removeEventListener('pointermove', onPointerMove)
        document.removeEventListener('pointerout', onPointerOut)
        window.removeEventListener('blur', stop)
        document.body.classList.remove('has-custom-cursor')
      }
    }

    const sync = () => {
      removePointerTracking()
      removePointerTracking = () => {}
      enable()
    }

    sync()
    pointerQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)

    return () => {
      removePointerTracking()
      pointerQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  return <div className="cursor-environment" ref={layerRef} aria-hidden="true"><span className="custom-cursor" /></div>
}
