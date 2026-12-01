import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import contactPortrait from '../../assets/contact-portrait.png'
import { CONTACT_DATA } from '../../data/portfolioData'
import {
  GitHubIcon,
  HandDrawnHeartIcon,
  LinkedInIcon,
  LocationPinIcon,
  MailIcon,
} from '../common/EditorialIcons'
import { IconBadge } from '../common/IconBadge'
import { Reveal } from '../common/Reveal'
import { SectionRule } from '../common/SectionRule'

/**
 * Section 5: Contact Me
 * Preserves the signature editorial spread: coiled burgundy cord dropping from
 * the top edge to the phone portrait on the left, bold burgundy CONTACT ME
 * header, functional Email & LinkedIn links, inactive GitHub placeholder, and star rule.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts; mailto remains functional
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#FBF5E9] pt-0 pb-16 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Phone portrait with coiled cord anchored flush to top */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-start">
            <Reveal y={-12} className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[340px]">
              <img
                src={contactPortrait}
                alt="Mondira Das speaking on a vintage burgundy telephone receiver"
                className="block w-full h-auto object-contain drop-shadow-[0_12px_28px_rgba(30,25,24,0.1)]"
              />
            </Reveal>
          </div>

          {/* Right column: CONTACT ME + Let's Connect + Contact rows */}
          <div className="pt-4 lg:col-span-7 lg:pt-20">
            <Reveal>
              <h2
                id="contact-heading"
                className="text-right font-display font-black uppercase tracking-[-0.02em] text-[#7D0A1E]"
              >
                <span className="block text-[clamp(3.1rem,9vw,6rem)] leading-[0.9]">
                  CONTACT
                </span>
                <span className="block text-[clamp(3.1rem,9vw,6rem)] leading-[0.92]">
                  ME
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="mt-8">
              <div className="flex items-center gap-5">
                <h3 className="font-serif text-3xl font-semibold text-[#7D0A1E] sm:text-[34px] whitespace-nowrap">
                  {CONTACT_DATA.subheading}
                </h3>
                <span className="h-[1.5px] flex-1 bg-[#7D0A1E]/75" aria-hidden="true" />
              </div>

              <p className="mt-4 max-w-lg text-[16px] leading-[1.65] text-[#2A2321] sm:text-[17px]">
                {CONTACT_DATA.intro}{' '}
                <HandDrawnHeartIcon className="inline-block -mt-1 ml-1 h-5 w-5 text-[#7D0A1E]" />
              </p>
            </Reveal>

            {/* Contact methods list */}
            <ul className="mt-8 space-y-5" aria-label="Contact channels">
              {/* 1. Email (mailto + copy button) */}
              <Reveal delay={0.14}>
                <li className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl p-2 -ml-2 transition-colors hover:bg-[#F3E9D8]/65">
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="flex min-w-0 items-center gap-4 sm:gap-5 focus-visible:outline-none"
                  >
                    <IconBadge size="md">
                      <MailIcon className="h-7 w-7" />
                    </IconBadge>
                    <div className="min-w-0">
                      <span className="block font-serif text-xl font-semibold text-[#7D0A1E]">
                        Email
                      </span>
                      <span className="block truncate text-sm text-[#2A2321] underline decoration-[#7D0A1E]/30 underline-offset-4 transition-colors group-hover:text-[#7D0A1E] group-hover:decoration-[#7D0A1E] sm:text-base">
                        {CONTACT_DATA.email}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#7D0A1E]/25 bg-[#FBF7F0] px-3 py-1.5 text-xs font-medium text-[#7D0A1E] transition-all hover:border-[#7D0A1E] hover:bg-[#7D0A1E] hover:text-[#FBF7F0]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </li>
              </Reveal>

              {/* 2. LinkedIn (functional external link) */}
              <Reveal delay={0.18}>
                <li>
                  <a
                    href={CONTACT_DATA.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl p-2 -ml-2 transition-colors hover:bg-[#F3E9D8]/65"
                  >
                    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                      <IconBadge size="md">
                        <LinkedInIcon className="h-7 w-7" />
                      </IconBadge>
                      <div className="min-w-0">
                        <span className="block font-serif text-xl font-semibold text-[#7D0A1E]">
                          LinkedIn
                        </span>
                        <span className="block truncate text-sm text-[#2A2321] underline decoration-[#7D0A1E]/30 underline-offset-4 transition-colors group-hover:text-[#7D0A1E] group-hover:decoration-[#7D0A1E] sm:text-base">
                          {CONTACT_DATA.linkedinLabel}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#7D0A1E]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7D0A1E]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </Reveal>

              {/* 3. GitHub (kept inactive until profile link is provided) */}
              <Reveal delay={0.22}>
                <li
                  aria-disabled="true"
                  title="GitHub profile link coming soon"
                  className="group flex items-center gap-4 sm:gap-5 rounded-2xl p-2 -ml-2 cursor-not-allowed"
                >
                  <IconBadge size="md" disabled>
                    <GitHubIcon className="h-7 w-7" />
                  </IconBadge>
                  <div className="flex-1 max-w-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="font-serif text-xl font-semibold text-[#7D0A1E]">
                        GitHub
                      </span>
                      <span className="text-[11px] font-medium text-[#7D0A1E]/65 opacity-0 transition-opacity group-hover:opacity-100">
                        Profile coming soon
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-[1.5px] w-full bg-[#7D0A1E]/65"
                    />
                  </div>
                </li>
              </Reveal>

              {/* 4. Location */}
              <Reveal delay={0.26}>
                <li className="group flex items-center gap-4 sm:gap-5 rounded-2xl p-2 -ml-2 transition-colors hover:bg-[#F3E9D8]/45">
                  <IconBadge size="md">
                    <LocationPinIcon className="h-7 w-7" />
                  </IconBadge>
                  <div>
                    <span className="block font-serif text-xl font-semibold text-[#7D0A1E]">
                      Location
                    </span>
                    <span className="block text-sm text-[#2A2321] sm:text-base">
                      {CONTACT_DATA.location}
                    </span>
                  </div>
                </li>
              </Reveal>
            </ul>

            {/* Signature star rule at bottom */}
            <Reveal delay={0.3} className="mt-12">
              <SectionRule withSparkle />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
