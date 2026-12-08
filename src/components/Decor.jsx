import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

// Псевдослучайные числа: звёзды стоят на одних местах при каждом рендере
const rnd = (i, k) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
  return x - Math.floor(x)
}

export function Sky() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: 60 }, (_, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-cream"
          style={{
            left: `${rnd(i, 1) * 100}%`,
            top: `${rnd(i, 2) * 100}%`,
            width: 1 + rnd(i, 3) * 2,
            height: 1 + rnd(i, 3) * 2,
            '--d': `${2 + rnd(i, 4) * 4}s`,
            '--delay': `${rnd(i, 5) * 4}s`,
          }}
        />
      ))}
      <FloatingHearts count={10} />
    </div>
  )
}

export function FloatingHearts({ count }) {
  return Array.from({ length: count }, (_, i) => (
    <Heart
      key={i}
      aria-hidden
      className="float-up absolute -bottom-8 fill-current text-rose"
      size={10 + rnd(i, 6) * 16}
      style={{
        left: `${rnd(i, 7) * 96}%`,
        '--d': `${12 + rnd(i, 8) * 14}s`,
        '--delay': `${rnd(i, 9) * 12}s`,
        '--drift': `${(rnd(i, 10) - 0.5) * 120}px`,
        '--o': 0.15 + rnd(i, 11) * 0.3,
      }}
    />
  ))
}

// Гирлянда: провисающий провод с тёплыми лампочками
export function Garland({ className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 400 60" preserveAspectRatio="xMidYMin meet" className={`pointer-events-none w-full ${className}`}>
      <path d="M0 6 Q100 62 200 10 Q300 62 400 6" fill="none" stroke="#f6ead9" strokeOpacity=".25" />
      {[0.12, 0.28, 0.45, 0.62, 0.8, 0.95].flatMap((t, i) =>
        [0, 200].map((offset) => {
          const x = offset + t * 200
          const [y0, y2] = offset ? [10, 6] : [6, 10]
          const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * 62 + t ** 2 * y2
          return (
            <g key={`${offset}-${t}`} className="bulb" style={{ animationDelay: `${(i + offset / 100) * 0.45}s` }}>
              <circle cx={x} cy={y + 5} r="9" fill="#ffc978" opacity=".16" />
              <circle cx={x} cy={y + 5} r="3" fill="#ffd99c" />
            </g>
          )
        }),
      )}
    </svg>
  )
}

// Маленькое сердечко там, где она коснулась экрана
export function TapHearts() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    let id = 0
    const timers = new Set()
    const add = (e) => {
      const heart = { id: ++id, x: e.clientX, y: e.clientY }
      setHearts((list) => [...list.slice(-8), heart])
      const timer = setTimeout(() => {
        setHearts((list) => list.filter((h) => h.id !== heart.id))
        timers.delete(timer)
      }, 900)
      timers.add(timer)
    }
    window.addEventListener('click', add)
    return () => {
      window.removeEventListener('click', add)
      timers.forEach(clearTimeout)
    }
  }, [])

  return hearts.map((h) => (
    <Heart key={h.id} aria-hidden size={22} className="tap-heart fill-current" style={{ left: h.x, top: h.y }} />
  ))
}
