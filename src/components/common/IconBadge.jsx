import { motion } from 'framer-motion'

/**
 * Reusable blush rounded-square icon container (`#EFC6C6`) seen across
 * About, Skills, and Contact. Supports interactive hover/focus elevation
 * or an intentionally muted inactive state (for GitHub).
 */
export function IconBadge({
  children,
  variant = 'burgundy',
  size = 'md',
  disabled = false,
  className = '',
}) {
  const sizeClasses = {
    sm: 'w-14 h-14 rounded-[14px]',
    md: 'w-16 h-16 rounded-[15px]',
    lg: 'w-[74px] h-[74px] rounded-[16px]',
  }

  const colorClasses =
    variant === 'crimson'
      ? 'text-[#B41F27] bg-[#EFC8C8]'
      : variant === 'neutral'
        ? 'text-[#185C37] bg-transparent'
        : 'text-[#7D0A1E] bg-[#EFC6C6]'

  return (
    <motion.span
      whileHover={disabled ? undefined : { y: -3, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className={`inline-flex shrink-0 items-center justify-center transition-colors duration-200 ${sizeClasses[size]} ${colorClasses} ${
        disabled ? 'opacity-75' : 'group-hover:bg-[#E8B2B2] shadow-[0_2px_10px_rgba(125,10,30,0.06)]'
      } ${className}`}
    >
      {children}
    </motion.span>
  )
}
