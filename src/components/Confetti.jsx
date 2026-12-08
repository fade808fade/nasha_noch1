import { useMemo } from 'react'
import { Heart } from 'lucide-react'

const colors = ['#e9a9b4', '#f6ead9', '#ffc978', '#c2415f']

export default function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 130 }, (_, i) => ({
        heart: i % 4 === 0,
        color: colors[i % colors.length],
        size: 8 + Math.random() * 12,
        style: {
          left: `${Math.random() * 100}%`,
          '--d': `${3 + Math.random() * 3}s`,
          '--delay': `${Math.random() * 1.8}s`,
          '--drift': `${(Math.random() - 0.5) * 240}px`,
          '--spin': `${(Math.random() - 0.5) * 1080}deg`,
        },
      })),
    [],
  )

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p, i) =>
        p.heart ? (
          <Heart key={i} className="confetti fill-current" size={p.size + 6} style={{ ...p.style, color: p.color }} />
        ) : (
          <span key={i} className="confetti" style={{ ...p.style, width: p.size * 0.6, height: p.size, background: p.color }} />
        ),
      )}
    </div>
  )
}
