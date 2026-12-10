export default function IkatPanel() {
  const rows = [0, 1, 2, 3, 4]
  return (
    <svg className="ikat" viewBox="0 0 400 480" role="img" aria-label="Woven pattern in indigo, madder red and turmeric">
      <rect width="400" height="480" fill="var(--sand)" />
      {[24, 44, 436, 456].map((y, i) => (
        <rect key={y} x="0" y={y} width="400" height={i % 2 ? 8 : 14} fill={i % 2 ? 'var(--turmeric)' : 'var(--indigo)'} />
      ))}
      {rows.map((r) => {
        const cy = 110 + r * 62
        return (
          <g key={r} transform={`translate(${r % 2 ? 36 : 0} 0)`}>
            {[0, 1, 2, 3].map((c) => {
              const cx = 52 + c * 72
              return (
                <g key={c}>
                  <polygon points={`${cx},${cy - 26} ${cx + 28},${cy} ${cx},${cy + 26} ${cx - 28},${cy}`} fill="var(--madder)" />
                  <polygon points={`${cx},${cy - 13} ${cx + 14},${cy} ${cx},${cy + 13} ${cx - 14},${cy}`} fill="var(--turmeric)" />
                  <rect x={cx - 3} y={cy - 3} width="6" height="6" fill="var(--indigo)" />
                </g>
              )
            })}
          </g>
        )
      })}
      <g stroke="var(--indigo)" strokeWidth="2">
        {Array.from({ length: 34 }).map((_, i) => (
          <line key={i} x1={6 + i * 12} y1="462" x2={6 + i * 12} y2="480" opacity={i % 3 ? 0.6 : 1} />
        ))}
      </g>
    </svg>
  )
}
