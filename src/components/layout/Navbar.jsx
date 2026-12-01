import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../../data/portfolioData'

/**
 * Fixed editorial navigation bar.
 * Automatically adapts contrast between the dark Home cover and cream sections,
 * highlights the active section, and collapses into an accessible mobile drawer.
 */
export function Navbar({ activeId, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const isDarkHero = activeId === 'home' && !scrolled

  const handleNavClick = (e, id) => {
    e.preventDefault()
    if (mobileOpen) {
      setMobileOpen(false)
      // Defer scroll slightly so mobile menu collapse never cancels smooth scrolling
      window.setTimeout(() => onNavigate(id), 80)
      return
    }
    onNavigate(id)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isDarkHero
          ? 'bg-[#0E0C0B]/60 text-[#FBF7F0] border-b border-white/10 backdrop-blur-md'
          : 'bg-[#FBF7F0]/90 text-[#1E1918] border-b border-[#7D0A1E]/12 backdrop-blur-md shadow-[0_2px_20px_rgba(30,25,24,0.05)]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-2.5 text-left"
        >
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-serif text-sm font-bold transition-colors ${
              isDarkHero
                ? 'bg-[#FBF7F0]/15 text-[#FBF7F0] group-hover:bg-[#7D0A1E]'
                : 'bg-[#7D0A1E] text-[#FBF7F0] group-hover:bg-[#640717]'
            }`}
          >
            MD
          </span>
          <span className="font-serif text-base font-semibold tracking-tight sm:text-lg">
            Mondira Das
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? isDarkHero
                        ? 'text-[#FBF7F0]'
                        : 'text-[#7D0A1E] font-semibold'
                      : isDarkHero
                        ? 'text-[#FBF7F0]/75 hover:text-[#FBF7F0]'
                        : 'text-[#4E4340] hover:text-[#7D0A1E]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className={`absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full ${
                        isDarkHero ? 'bg-[#FBF7F0]' : 'bg-[#7D0A1E]'
                      }`}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden ${
            isDarkHero
              ? 'text-[#FBF7F0] hover:bg-white/10'
              : 'text-[#7D0A1E] hover:bg-[#7D0A1E]/10'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={`overflow-hidden border-t md:hidden ${
              isDarkHero
                ? 'border-white/10 bg-[#12100E]/95 text-[#FBF7F0]'
                : 'border-[#7D0A1E]/10 bg-[#FBF7F0]/98 text-[#1E1918]'
            }`}
          >
            <ul className="flex flex-col px-5 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? isDarkHero
                            ? 'bg-white/15 text-[#FBF7F0]'
                            : 'bg-[#EFC6C6]/55 text-[#7D0A1E] font-semibold'
                          : isDarkHero
                            ? 'text-[#FBF7F0]/80 hover:bg-white/8'
                            : 'text-[#1E1918]/80 hover:bg-[#7D0A1E]/8 hover:text-[#7D0A1E]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isDarkHero ? 'bg-[#FBF7F0]' : 'bg-[#7D0A1E]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
