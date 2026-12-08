import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, RotateCcw } from 'lucide-react'
import { finale, photos, signature } from '../content.js'
import { FloatingHearts, Garland } from './Decor.jsx'
import { Picture } from './Photo.jsx'
import Confetti from './Confetti.jsx'
import Reveal from './Reveal.jsx'

export default function Finale({ onRestart }) {
  const [yes, setYes] = useState(false)

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-28 text-center">
      <Garland className="absolute top-0 left-0 max-h-32" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bordeaux/60 blur-3xl" />
        <FloatingHearts count={14} />
      </div>

      <Reveal className="relative w-full max-w-lg">
        <div className="rounded-[2rem] border border-rose/40 p-2 shadow-[0_0_90px_rgba(233,169,180,0.35)]">
          {/* Если couple-final.jpg нет, снизу остаётся главное фото */}
          <Picture
            photo={photos.final}
            alt="Мы вместе"
            fallback={<Picture photo={photos.main} alt="Мы вместе" className="h-full w-full" />}
            className="aspect-[4/5] rounded-[1.6rem] sm:aspect-square"
          />
        </div>
      </Reveal>

      <div className="relative mt-12 w-full max-w-2xl" aria-live="polite">
        <AnimatePresence mode="wait">
          {!yes ? (
            <motion.div key="question" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-4xl sm:text-6xl">{finale.title}</h2>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <motion.button type="button" className="btn-primary text-lg" onClick={() => setYes(true)} whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}>
                  {finale.yes}
                </motion.button>
                <button type="button" className="btn-ghost" onClick={onRestart}>{finale.again}</button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="answer" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', bounce: 0.5, duration: 1 }}>
              <Heart size={56} className="mx-auto fill-current text-rose" />
              <h2 className="mt-5 text-4xl sm:text-6xl">{finale.hooray}</h2>
              <p className="mt-6 text-lg text-rose">{finale.promise}</p>
              {signature && <p className="mt-4 font-hand text-4xl">{signature}</p>}
              <button type="button" onClick={onRestart} className="mt-10 inline-flex items-center gap-2 text-sm text-cream/70 underline underline-offset-4">
                <RotateCcw size={16} /> Пережить это ещё раз
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {yes && <Confetti />}
    </section>
  )
}
