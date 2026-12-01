import { useEffect, useState } from 'react'

/**
 * Tracks which portfolio section is currently centered in the viewport
 * using IntersectionObserver, and provides a reliable smooth-scroll helper.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds])

  const scrollToSection = (id) => {
    const target = document.getElementById(id)
    if (!target) return

    const navOffset = id === 'home' ? 0 : 68
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - navOffset
    )

    window.scrollTo({ top, behavior: 'smooth' })
    setActiveId(id)
  }

  return { activeId, scrollToSection }
}
