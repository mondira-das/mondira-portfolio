import { ArrowUp } from 'lucide-react'
import { NAV_ITEMS } from '../../data/portfolioData'

/**
 * Minimal dark-editorial footer closing the page and offering quick navigation.
 */
export function Footer({ onNavigate }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#120F0E] text-[#FBF7F0] border-t border-[#7D0A1E]/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-serif text-lg font-semibold tracking-tight text-[#FBF7F0]">
            Mondira Das
          </p>
          <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#FBF7F0]/65">
            Web Designer &amp; Web Developer • Bhubaneswar, India
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(item.id)
              }}
              className="text-[#FBF7F0]/75 transition-colors hover:text-[#EFC6C6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <span className="text-xs text-[#FBF7F0]/55">
            &copy; {year} Mondira Das
          </span>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FBF7F0]/20 text-[#FBF7F0]/80 transition-all hover:-translate-y-0.5 hover:border-[#EFC6C6] hover:text-[#EFC6C6]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
