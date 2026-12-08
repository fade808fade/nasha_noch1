import { useRef, useState } from 'react'
import { Music, Pause } from 'lucide-react'
import { music } from '../content.js'

// Музыка включается только по нажатию — сама никогда не играет
export default function MusicButton() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  const toggle = () => {
    const el = audio.current
    if (el.paused) {
      el.volume = 0.55
      el.play().catch(() => setFailed(true))
    } else {
      el.pause()
    }
  }

  return (
    <>
      <audio
        ref={audio}
        src={music}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {!failed && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? 'Выключить музыку' : 'Включить музыку'}
          className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full border border-cream/25 bg-night/75 px-4 py-3 text-sm text-cream backdrop-blur"
        >
          {playing ? <Pause size={18} /> : <Music size={18} />}
          <span className="hidden sm:inline">{playing ? 'Пауза' : 'Музыка'}</span>
        </button>
      )}
    </>
  )
}
