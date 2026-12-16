/** Nine frames close over the viewport during a route change; the centre frame is the selected one. */
export function FrameCurtain() {
  return (
    <div className="curtain" id="frame-curtain" aria-hidden="true">
      <div className="curtain__grid">
        {Array.from({ length: 9 }).map((_, index) => (
          <i key={index} className={`curtain__cell ${index === 4 ? 'is-selected' : ''}`} />
        ))}
      </div>
    </div>
  )
}
