/** O anel com duas pontas do logo da UNEAC, como desenho reutilizável. */
export function Simbolo({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 432 614" className={className} style={style} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M321 2C180 42 1 160 1 307c0 119 96 213 217 213l-107 92c140-42 320-158 320-305 0-119-98-213-218-213L321 2ZM215 172a134 134 0 1 0 0 268 134 134 0 0 0 0-268Z"
      />
    </svg>
  )
}
