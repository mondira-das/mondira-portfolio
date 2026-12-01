import { motion } from 'framer-motion'
import { Clock, Layers, Sparkles } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/portfolioData'
import { Reveal } from '../common/Reveal'
import { SectionRule } from '../common/SectionRule'

/**
 * Section 4: Projects (Placeholder until Bhubaneswar Live is ready)
 * Maintains the cream, burgundy, and dark editorial visual language while
 * clearly indicating upcoming work without fabricating completed projects.
 */
export function ProjectsSection() {
  const { featured, upcomingSlots, subtitle, note } = PROJECTS_DATA

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#F4ECE0] py-20 sm:py-24 border-y border-[#7D0A1E]/10"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.32em] uppercase text-[#7D0A1E]">
                {subtitle}
              </p>
              <h2
                id="projects-heading"
                className="mt-2 font-serif text-[clamp(3rem,8vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.02em] text-[#7D0A1E]"
              >
                Projects
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4E4340] sm:text-base">
              {note}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <SectionRule />
        </Reveal>

        {/* Featured Upcoming Project: Bhubaneswar Live */}
        <Reveal delay={0.14} className="mt-10">
          <motion.article
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#7D0A1E]/18 bg-[#FBF7F0] shadow-[0_18px_45px_rgba(30,25,24,0.07)] lg:grid-cols-12"
          >
            {/* Dark editorial masthead placeholder preview */}
            <div className="relative flex min-h-[260px] flex-col justify-between bg-[#141110] p-8 text-[#FBF7F0] lg:col-span-5 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(125,10,30,0.38)_0%,transparent_60%)]"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-[0.26em] uppercase text-[#EFC6C6]">
                  01 / {featured.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFC6C6]/30 bg-[#7D0A1E]/45 px-3 py-1 text-xs font-medium text-[#FBF7F0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EFC6C6] animate-pulse" aria-hidden="true" />
                  {featured.status}
                </span>
              </div>

              <div className="relative z-10 my-8">
                <p className="font-serif text-4xl font-bold tracking-tight text-[#FBF7F0] sm:text-5xl">
                  Bhubaneswar
                  <span className="block italic font-medium text-[#EFC6C6]">Live</span>
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-xs text-[#FBF7F0]/65">
                <Clock className="h-3.5 w-3.5 text-[#EFC6C6]" aria-hidden="true" />
                <span>Live case study &amp; link arriving soon</span>
              </div>
            </div>

            {/* Project placeholder details */}
            <div className="flex flex-col justify-between p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFC6C6]/55 px-3 py-1 text-xs font-semibold text-[#7D0A1E]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Placeholder Showcase
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold text-[#1E1918] sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4E4340]">
                  {featured.summary}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#2A2321]">
                  {featured.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7D0A1E]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-[#7D0A1E]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2" aria-label="Planned technologies">
                  {featured.plannedStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#7D0A1E]/20 bg-[#FAF2E6] px-3 py-1 text-xs font-medium text-[#7D0A1E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span
                  aria-disabled="true"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#7D0A1E]/25 bg-[#EFC6C6]/35 px-4 py-2 text-xs font-semibold tracking-wide uppercase text-[#7D0A1E]/75 cursor-not-allowed select-none"
                >
                  Preview Coming Soon
                </span>
              </div>
            </div>
          </motion.article>
        </Reveal>

        {/* Secondary upcoming placeholder slots */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {upcomingSlots.map((slot, idx) => (
            <Reveal key={slot.id} delay={0.2 + idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#7D0A1E]/30 bg-[#FBF7F0]/75 p-6 transition-colors hover:border-[#7D0A1E]/55 hover:bg-[#FBF7F0]">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold tracking-[0.22em] uppercase text-[#7D0A1E]/75">
                    <span>{slot.number}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EFC6C6]/45 px-2.5 py-0.5 text-[11px] font-medium tracking-normal normal-case text-[#7D0A1E]">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      {slot.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#1E1918]">
                    {slot.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E4340]">
                    {slot.description}
                  </p>
                </div>
                <div className="mt-5 h-[1px] w-full bg-[#7D0A1E]/15" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
