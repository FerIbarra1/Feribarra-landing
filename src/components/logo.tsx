/**
 * Logo `<fi/>`. Chevrones en «muted», F e i en el color de texto, punto de la i
 * y diagonal en el acento. Todo sale de variables, así que cambia con el tema.
 * Geometría tomada de docs/rediseno-2026/brand/mark.svg.
 */
export function Logo({
  className,
  strokeWidth = 5.5,
}: {
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      viewBox="0 0 116 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <polyline
        points="22,16 6,32 22,48"
        fill="none"
        stroke="var(--muted)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="31" y="14" width="6" height="36" rx="1" fill="var(--text)" />
      <rect x="31" y="14" width="19" height="6" rx="1" fill="var(--text)" />
      <rect x="31" y="29" width="15" height="5.5" rx="1" fill="var(--text)" />
      <rect x="55" y="25" width="6" height="25" rx="1" fill="var(--text)" />
      <rect x="55" y="14" width="6" height="6" rx="1" fill="var(--accent)" />
      <line
        x1="81"
        y1="12"
        x2="70"
        y2="52"
        stroke="var(--accent)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polyline
        points="92,16 108,32 92,48"
        fill="none"
        stroke="var(--muted)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
