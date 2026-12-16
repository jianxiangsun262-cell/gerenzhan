type FrameLogoProps = {
  className?: string
}

/** The 3×3 frame mark: eight candidates, one selected cell. */
export function FrameLogo({ className = '' }: FrameLogoProps) {
  return (
    <span className={`frame-logo ${className}`} aria-hidden="true">
      {Array.from({ length: 9 }).map((_, index) => (
        <i key={index} className={index === 4 ? 'is-selected' : ''} />
      ))}
    </span>
  )
}
