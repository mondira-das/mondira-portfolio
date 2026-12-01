import skillsDesk from '../../assets/skills-desk.png'
import { SKILLS_DATA } from '../../data/portfolioData'
import {
  CssBadgeIcon,
  ExcelBadgeIcon,
  HtmlBadgeIcon,
  JsBadgeIcon,
  MongoDbBadgeIcon,
  ReactBadgeIcon,
  SqlBadgeIcon,
} from '../common/EditorialIcons'
import { IconBadge } from '../common/IconBadge'
import { Reveal } from '../common/Reveal'
import { SectionRule } from '../common/SectionRule'

const SKILL_ICONS = {
  html: HtmlBadgeIcon,
  css: CssBadgeIcon,
  javascript: JsBadgeIcon,
  react: ReactBadgeIcon,
  sql: SqlBadgeIcon,
  mongodb: MongoDbBadgeIcon,
  excel: ExcelBadgeIcon,
}

/**
 * Section 3: Skills
 * Sunlit cream editorial layout featuring serif "Skills" header,
 * Frontend & Backend/Database badge grids, and the desk portrait on the right.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#FAF2E6] pt-20 pb-0 sm:pt-24"
    >
      {/* Architectural window-light reflection overlay matching the design */}
      <div aria-hidden="true" className="skills-window-light pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <h2
            id="skills-heading"
            className="font-serif text-[clamp(3.8rem,10vw,6.75rem)] font-bold leading-[0.95] tracking-[-0.02em] text-[#7D0A1E]"
          >
            Skills
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Skill categories & interactive badges */}
          <div className="space-y-12 pb-16 lg:col-span-7 lg:pb-24">
            {SKILLS_DATA.map((group, groupIdx) => (
              <Reveal key={group.id} delay={0.08 + groupIdx * 0.1}>
                <div>
                  <div className="flex items-center gap-4">
                    <h3 className="font-serif text-2xl font-medium text-[#1E1918] sm:text-[28px] whitespace-nowrap">
                      {group.category}
                    </h3>
                    <SectionRule className="flex-1 max-w-[14rem]" />
                  </div>

                  <ul className="mt-7 grid grid-cols-2 gap-6 sm:flex sm:flex-wrap sm:gap-8">
                    {group.items.map((skill) => {
                      const Icon = SKILL_ICONS[skill.icon] || HtmlBadgeIcon
                      const isExcel = skill.icon === 'excel'
                      return (
                        <li
                          key={skill.id}
                          className="group flex flex-col items-center text-center sm:w-[92px]"
                        >
                          <IconBadge
                            variant={isExcel ? 'neutral' : 'burgundy'}
                            size="lg"
                            className={isExcel ? '!bg-transparent !shadow-none group-hover:!bg-[#EFC6C6]/35' : ''}
                          >
                            <Icon className={isExcel ? 'h-12 w-12' : 'h-10 w-10'} />
                          </IconBadge>
                          <span className="mt-3 font-serif text-base font-medium text-[#1E1918] transition-colors group-hover:text-[#7D0A1E] sm:text-[17px]">
                            {skill.name}
                          </span>
                          <span className="mt-1 text-[11px] leading-tight text-[#4E4340]/0 transition-all duration-200 group-hover:text-[#4E4340] max-w-[110px]">
                            {skill.level}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right column: Woman working at desk with MacBook and bow mug */}
          <div className="relative flex justify-end lg:col-span-5 lg:-mr-6">
            <Reveal delay={0.2} y={20} className="w-full max-w-[440px] lg:max-w-[500px]">
              <img
                src={skillsDesk}
                alt="Mondira Das working on a laptop at a wooden desk beside a cream ceramic mug"
                style={{
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 16%, black 100%)',
                  maskImage: 'linear-gradient(to right, transparent 0%, black 16%, black 100%)',
                }}
                className="ml-auto block w-full h-auto object-contain select-none"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
