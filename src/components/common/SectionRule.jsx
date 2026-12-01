import { SparkleIcon } from './EditorialIcons'

/**
 * Editorial divider line with optional label or center sparkle ornament.
 */
export function SectionRule({ label, withSparkle = false, className = '' }) {
  if (withSparkle) {
    return (
      <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
        <span className="h-[1.5px] flex-1 bg-[#7D0A1E]/75" />
        <SparkleIcon className="h-5 w-5 text-[#7D0A1E]" />
        <span className="h-[1.5px] flex-1 bg-[#7D0A1E]/75" />
      </div>
    )
  }

  if (label) {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <span className="h-[1px] w-10 sm:w-14 bg-[#9C1C24]/70" aria-hidden="true" />
        <h3 className="font-display text-xs sm:text-[13px] font-bold tracking-[0.35em] uppercase text-[#9C1C24]">
          {label}
        </h3>
        <span className="h-[1px] flex-1 max-w-[9rem] bg-[#9C1C24]/70" aria-hidden="true" />
      </div>
    )
  }

  return <div className={`editorial-taper-line ${className}`} aria-hidden="true" />
}
