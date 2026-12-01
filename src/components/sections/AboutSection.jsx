import aboutPortrait from '../../assets/about-portrait.png'
import { ABOUT_DATA } from '../../data/portfolioData'
import { BookIcon, GraduationIcon, TrophyIcon } from '../common/EditorialIcons'
import { IconBadge } from '../common/IconBadge'
import { Reveal } from '../common/Reveal'
import { SectionRule } from '../common/SectionRule'

const EDUCATION_ICONS = {
  graduation: GraduationIcon,
  book: BookIcon,
  trophy: TrophyIcon,
}

/**
 * Section 2: About Me & Education
 * Recreates the warm cream spread with giant stacked crimson "ABOUT / ME" display type,
 * editorial biography, education badge list, and bottom-right portrait cutout.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#F8F4EC] pt-20 pb-0 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Top asymmetric editorial headline: ABOUT / ME (stacked cleanly on mobile, split on desktop) */}
        <Reveal>
          <h2 id="about-heading" className="font-display font-black uppercase tracking-[-0.02em] text-[#B41F27]">
            <span className="block text-[clamp(3.6rem,11.5vw,7rem)] leading-[0.88]">
              ABOUT <span className="lg:hidden">ME</span>
            </span>
          </h2>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Bio + Education */}
          <div className="pb-16 lg:col-span-7 lg:pb-24">
            <Reveal delay={0.08}>
              <p className="max-w-xl text-[16px] leading-[1.7] text-[#2A2321] sm:text-[17.5px]">
                {ABOUT_DATA.bio}
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-10">
              <SectionRule label="EDUCATION" />
            </Reveal>

            <ul className="mt-7 space-y-6" aria-label="Academic background">
              {ABOUT_DATA.education.map((item, idx) => {
                const Icon = EDUCATION_ICONS[item.icon] || GraduationIcon
                return (
                  <Reveal key={item.id} delay={0.18 + idx * 0.07}>
                    <li className="group flex items-start gap-4 sm:gap-5 rounded-2xl p-2 -ml-2 transition-colors hover:bg-[#EFE6D8]/60">
                      <IconBadge variant="crimson" size="md">
                        <Icon className="h-7 w-7" />
                      </IconBadge>
                      <div className="pt-0.5">
                        <h3 className="text-lg font-bold tracking-tight text-[#1E1918] sm:text-[19px]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[15px] leading-snug text-[#2E2725] sm:text-base">
                          {item.institution}
                          {item.location && (
                            <>
                              <br />
                              {item.location}
                            </>
                          )}
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#9C1C24]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                )
              })}
            </ul>
          </div>

          {/* Right column: Stacked "ME" (desktop) + Portrait cutout */}
          <div className="relative flex flex-col items-end lg:col-span-5">
            <Reveal delay={0.06} className="hidden w-full text-right lg:block lg:-mt-8">
              <span
                aria-hidden="true"
                className="font-display text-[clamp(3.6rem,11.5vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-[#B41F27] select-none"
              >
                ME
              </span>
            </Reveal>

            <Reveal delay={0.18} y={24} className="mt-4 w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[390px]">
              <img
                src={aboutPortrait}
                alt="Mondira Das holding an open laptop in a crisp white button-down shirt"
                className="ml-auto block w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(30,25,24,0.12)] transition-transform duration-500 hover:-translate-y-1"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
