/**
 * Custom editorial SVG icons faithfully matching the reference designs
 * (Education icons, Skills badges, Contact badges, hand-drawn heart, and sparkle).
 */

export function GraduationIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 12.5L16 6.5L29 12.5L16 18.5L3 12.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 15.2V21.2C8.5 23.2 11.9 25 16 25C20.1 25 23.5 23.2 23.5 21.2V15.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M27 13.5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="27" cy="22.5" r="1.3" fill="currentColor" />
    </svg>
  )
}

export function BookIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 9.5C13.6 7.8 9.8 7.5 5 8.4V23.2C9.8 22.3 13.6 22.6 16 24.3C18.4 22.6 22.2 22.3 27 23.2V8.4C22.2 7.5 18.4 7.8 16 9.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 9.5V24.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8.5 12.6C10.8 12.3 12.6 12.6 13.8 13.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.5 16.5C10.8 16.2 12.6 16.5 13.8 17.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M23.5 12.6C21.2 12.3 19.4 12.6 18.2 13.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M23.5 16.5C21.2 16.2 19.4 16.5 18.2 17.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function TrophyIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 6.5H22V14C22 17.3 19.3 20 16 20C12.7 20 10 17.3 10 14V6.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M10 8.5H6.5C6.5 12.5 7.5 14.5 10 14.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 8.5H25.5C25.5 12.5 24.5 14.5 22 14.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 20V25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 25.5H21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function HtmlBadgeIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M6.5 5H29.5L27.4 27.6L18 30.8L8.6 27.6L6.5 5Z" fill="currentColor" />
      <path
        d="M11.6 10.8H24.4L24 14.2H15.2L15.6 17.6H23.6L22.8 25L18 26.5L13.2 25L12.9 21.6H16.2L16.4 23.1L18 23.6L19.7 23.1L20 20.5H12.5L11.6 10.8Z"
        fill="#F5DADA"
      />
    </svg>
  )
}

export function CssBadgeIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M6.5 5H29.5L27.4 27.6L18 30.8L8.6 27.6L6.5 5Z" fill="currentColor" />
      <path
        d="M11.5 10.8H24.5L24.1 14.2H18.4L23.7 16.5L22.8 25L18 26.5L13.2 25L12.9 21.5H16.2L16.4 23.1L18 23.6L19.7 23.1L20.1 19.3H12.6L12.3 16.2L18.2 13.8H11.9L11.5 10.8Z"
        fill="#F5DADA"
      />
    </svg>
  )
}

export function JsBadgeIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" rx="6" fill="currentColor" />
      <text
        x="18"
        y="24"
        textAnchor="middle"
        fill="#F5DADA"
        fontFamily="Montserrat, sans-serif"
        fontWeight="800"
        fontSize="14"
        letterSpacing="-0.5"
      >
        JS
      </text>
    </svg>
  )
}

export function ReactBadgeIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="2.7" fill="currentColor" />
      <ellipse cx="20" cy="20" rx="15" ry="5.8" stroke="currentColor" strokeWidth="1.9" />
      <ellipse
        cx="20"
        cy="20"
        rx="15"
        ry="5.8"
        transform="rotate(60 20 20)"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="15"
        ry="5.8"
        transform="rotate(120 20 20)"
        stroke="currentColor"
        strokeWidth="1.9"
      />
    </svg>
  )
}

export function SqlBadgeIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <ellipse cx="18" cy="9.5" rx="10" ry="3.8" stroke="currentColor" strokeWidth="2.1" />
      <path d="M8 9.5V26.5C8 28.6 12.5 30.3 18 30.3C23.5 30.3 28 28.6 28 26.5V9.5" stroke="currentColor" strokeWidth="2.1" />
      <path d="M8 15.2C8 17.3 12.5 19 18 19C23.5 19 28 17.3 28 15.2" stroke="currentColor" strokeWidth="2.1" />
      <path d="M8 21C8 23.1 12.5 24.8 18 24.8C23.5 24.8 28 23.1 28 21" stroke="currentColor" strokeWidth="2.1" />
    </svg>
  )
}

export function MongoDbBadgeIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 4.5C18 4.5 25.5 12.4 25.5 20.5C25.5 26 21.8 29.8 18 31.2C14.2 29.8 10.5 26 10.5 20.5C10.5 12.4 18 4.5 18 4.5Z"
        fill="currentColor"
      />
      <path d="M18 9.5V32.5" stroke="#F5DADA" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function ExcelBadgeIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      {/* Grid sheet */}
      <rect x="13" y="6" width="21" height="28" rx="2.5" fill="#185C37" />
      <rect x="20" y="9.5" width="5" height="3.8" rx="0.6" fill="#33C481" />
      <rect x="26.5" y="9.5" width="5" height="3.8" rx="0.6" fill="#21A366" />
      <rect x="20" y="15" width="5" height="3.8" rx="0.6" fill="#21A366" />
      <rect x="26.5" y="15" width="5" height="3.8" rx="0.6" fill="#107C41" />
      <rect x="20" y="20.5" width="5" height="3.8" rx="0.6" fill="#107C41" />
      <rect x="26.5" y="20.5" width="5" height="3.8" rx="0.6" fill="#185C37" stroke="#33C481" strokeWidth="0.6" />
      <rect x="20" y="26" width="5" height="3.8" rx="0.6" fill="#185C37" stroke="#21A366" strokeWidth="0.6" />
      <rect x="26.5" y="26" width="5" height="3.8" rx="0.6" fill="#107C41" />
      {/* Front X tile */}
      <rect x="5" y="11" width="17" height="18" rx="2.5" fill="#107C41" />
      <path d="M9.8 15.6L17.2 24.4M17.2 15.6L9.8 24.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function MailIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4.5" y="7.5" width="23" height="17" rx="2.8" stroke="currentColor" strokeWidth="2.1" />
      <path d="M5.5 9L16 17.5L26.5 9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LinkedInIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <text
        x="16"
        y="22.5"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Montserrat, sans-serif"
        fontWeight="900"
        fontSize="19"
      >
        in
      </text>
    </svg>
  )
}

export function GitHubIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 4.5C9.65 4.5 4.5 9.65 4.5 16C4.5 21.08 7.79 25.38 12.36 26.9C12.93 27 13.15 26.65 13.15 26.35C13.15 26.08 13.14 25.18 13.13 24.22C9.94 24.91 9.27 22.87 9.27 22.87C8.75 21.55 7.99 21.2 7.99 21.2C6.95 20.49 8.07 20.5 8.07 20.5C9.22 20.58 9.83 21.68 9.83 21.68C10.85 23.43 12.51 22.92 13.17 22.63C13.27 21.89 13.57 21.38 13.9 21.1C11.35 20.81 8.67 19.83 8.67 15.43C8.67 14.18 9.12 13.15 9.85 12.35C9.73 12.06 9.34 10.89 9.96 9.31C9.96 9.31 10.92 9 13.12 10.48C14.04 10.22 15.02 10.1 16 10.09C16.98 10.1 17.96 10.22 18.88 10.48C21.08 9 22.04 9.31 22.04 9.31C22.66 10.89 22.27 12.06 22.15 12.35C22.89 13.15 23.33 14.18 23.33 15.43C23.33 19.84 20.64 20.81 18.08 21.09C18.49 21.44 18.86 22.14 18.86 23.22C18.86 24.76 18.84 26 18.84 26.35C18.84 26.66 19.05 27.01 19.64 26.9C24.21 25.38 27.5 21.08 27.5 16C27.5 9.65 22.35 4.5 16 4.5Z"
      />
    </svg>
  )
}

export function LocationPinIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 27.5C16 27.5 24 19.7 24 13.5C24 9.08 20.42 5.5 16 5.5C11.58 5.5 8 9.08 8 13.5C8 19.7 16 27.5 16 27.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13.5" r="3" stroke="currentColor" strokeWidth="2.1" />
    </svg>
  )
}

export function HandDrawnHeartIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 20.2C12 20.2 4.2 14.7 4 9.2C3.85 6.4 6.1 4.4 8.5 4.7C10.2 4.9 11.4 6 12 7.3C12.6 6 13.8 4.9 15.5 4.7C17.9 4.4 20.15 6.4 20 9.2C19.8 14.7 12 20.2 12 20.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SparkleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
    </svg>
  )
}
