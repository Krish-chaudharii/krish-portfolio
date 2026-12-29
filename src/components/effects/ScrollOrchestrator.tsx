import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap, registerAnimationPlugins, ScrollTrigger } from '../../lib/animations'
import './scroll-orchestrator.css'

const sectionScenes = [
  ['.projects-section', '.projects-section__inner'],
  ['.journey-section', '.journey-section__inner'],
  ['.capabilities-section', '.capabilities-section__inner'],
  ['.contact-section', '.contact-section__inner'],
] as const

export function ScrollOrchestrator() {
  const progressRef = useRef<HTMLSpanElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') root.style.scrollBehavior = 'auto'
    }
    const handlePointerDown = () => {
      root.style.scrollBehavior = ''
    }
    window.addEventListener('keydown', handleKeyDown, true)
    window.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true })
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('pointerdown', handlePointerDown, true)
      root.style.scrollBehavior = ''
    }
  }, [])

  useEffect(() => {
    registerAnimationPlugins()
    const progress = progressRef.current
    let revealObserver: IntersectionObserver | undefined
    const context = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: () => ScrollTrigger.maxScroll(window),
        invalidateOnRefresh: true,
        onUpdate: (trigger) => {
          if (progress) progress.style.transform = `scaleX(${trigger.progress})`
        },
        onRefresh: (trigger) => {
          if (progress) progress.style.transform = `scaleX(${trigger.progress})`
        },
      })

      if (reducedMotion) return

      for (const [sectionSelector, innerSelector] of sectionScenes) {
        const section = document.querySelector<HTMLElement>(sectionSelector)
        const inner = section?.querySelector<HTMLElement>(innerSelector)
        if (!section || !inner) continue

        gsap.fromTo(inner, { y: 20, opacity: 0.94 }, {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 94%',
            end: 'top 48%',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        })
      }

      const finePointer = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches
      if (finePointer) {
        const heroGrid = document.querySelector<HTMLElement>('.hero__grid')
        const hero = document.querySelector<HTMLElement>('.hero')
        if (heroGrid && hero) {
          gsap.fromTo(heroGrid, { backgroundPositionY: '0px' }, {
            backgroundPositionY: '26px',
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
          })
        }

        gsap.utils.toArray<HTMLElement>('.project-visual__index').forEach((label) => {
          const visual = label.closest('.project-visual')
          if (!visual) return
          gsap.to(label, {
            y: -10,
            ease: 'none',
            scrollTrigger: { trigger: visual, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          })
        })
      }
    })

    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('.scroll-reveal'))
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((element) => element.classList.add('is-visible'))
    } else {
      revealObserver = new IntersectionObserver((entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.target === second.target ? 0 : first.target.compareDocumentPosition(second.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)
        entering.forEach((entry, index) => {
          const element = entry.target as HTMLElement
          element.style.setProperty('--reveal-delay', `${Math.min(index, 3) * 45}ms`)
          element.classList.add('is-visible')
          revealObserver?.unobserve(element)
        })
      }, { threshold: 0.12 })
      revealTargets.filter((element) => !element.classList.contains('is-visible')).forEach((element) => revealObserver?.observe(element))
    }

    ScrollTrigger.refresh()
    return () => {
      revealObserver?.disconnect()
      context.revert()
    }
  }, [reducedMotion])

  return <div className="page-progress" aria-hidden="true"><span ref={progressRef} /></div>
}
