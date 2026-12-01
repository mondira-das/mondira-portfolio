import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import heroImage from '../../assets/home-bg.jpg'
import { HERO_DATA } from '../../data/portfolioData'

/**
 * Section 1: Home / Cover ("Portfólio")
 * Preserves the dark editorial magazine cover with split serif typography
 * overlaid dynamically on the portrait using container-relative sizing.
 */
export function HomeSection({ onNavigate }) {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0B0A09] px-4 pt-20 pb-10 text-[#F6F0E6]"
    >
      {/* Subtle ambient editorial glow behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(125,10,30,0.16)_0%,rgba(11,10,9,0.92)_65%)]"
      />

      {/* Screen-reader friendly single H1 for the portfolio */}
      <h1 id="home-heading" className="sr-only">
        Portfólio — {HERO_DATA.name}, {HERO_DATA.role}
      </h1>

      {/* 4:5 editorial cover frame matching the original poster composition */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ containerType: 'inline-size' }}
        className="relative z-10 aspect-[4/5] w-full max-w-[min(92vw,540px)] lg:max-w-[min(64vh,600px)] overflow-hidden rounded-sm shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
      >
        <img
          src={heroImage}
          alt="Mondira Das seated outside reading Le Journal newspaper in a white editorial outfit"
          className="h-full w-full object-cover object-center select-none"
        />

        {/* Soft edge vignette to blend portrait into dark stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_54%,rgba(11,10,9,0.52)_100%)]"
        />

        {/* Top-left split editorial letters: "Po / rt" */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontSize: '18cqw', lineHeight: 0.84 }}
          className="pointer-events-none absolute top-[16.5%] left-[8.5%] font-serif font-semibold tracking-[-0.02em] text-[#F6F0E6] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] select-none"
        >
          <span className="block">{HERO_DATA.splitTitle.topLeft}</span>
          <span className="block pl-[24%]">{HERO_DATA.splitTitle.bottomLeft}</span>
        </motion.div>

        {/* Mid-right split editorial letters: "fó / lio" */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontSize: '18cqw', lineHeight: 0.84 }}
          className="pointer-events-none absolute top-[35.5%] right-[9.5%] font-serif font-semibold tracking-[-0.02em] text-[#F6F0E6] drop-shadow-[0_4px_20px_rgba(0,0,0,0.42)] select-none"
        >
          <span className="block pl-[10%]">{HERO_DATA.splitTitle.topRight}</span>
          <span className="block">{HERO_DATA.splitTitle.bottomRight}</span>
        </motion.div>

        {/* Bottom signature lockup */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-[6%] bottom-[3%] text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-[#F6F0E6]/85" aria-hidden="true" />
            <p
              style={{ fontSize: '5.5cqw' }}
              className="font-serif font-semibold tracking-tight text-[#F6F0E6] whitespace-nowrap"
            >
              {HERO_DATA.name}
            </p>
            <span className="h-[1px] flex-1 bg-[#F6F0E6]/85" aria-hidden="true" />
          </div>
          <p
            style={{ fontSize: '2.55cqw' }}
            className="mt-[0.8%] font-display font-bold tracking-[0.09em] uppercase text-[#F6F0E6]/95"
          >
            {HERO_DATA.role}
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll cue into About section */}
      <motion.button
        type="button"
        onClick={() => onNavigate('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="group relative z-10 mt-6 inline-flex items-center gap-2 rounded-full border border-[#F6F0E6]/20 bg-[#F6F0E6]/5 px-4 py-1.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F6F0E6]/80 transition-all hover:border-[#EFC6C6]/60 hover:bg-[#7D0A1E]/40 hover:text-[#F6F0E6]"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
      </motion.button>
    </section>
  )
}
