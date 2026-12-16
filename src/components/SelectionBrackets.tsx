type SelectionBracketsProps = {
  className?: string
}

/** Blue frame corners that lock onto the selected frame on hover and focus. */
export function SelectionBrackets({ className = '' }: SelectionBracketsProps) {
  return (
    <span className={`brackets ${className}`} aria-hidden="true">
      <i className="brackets__corner brackets__corner--tl" />
      <i className="brackets__corner brackets__corner--tr" />
      <i className="brackets__corner brackets__corner--bl" />
      <i className="brackets__corner brackets__corner--br" />
    </span>
  )
}
