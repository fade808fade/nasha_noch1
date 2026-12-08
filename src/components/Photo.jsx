import { useState } from 'react'
import { Camera } from 'lucide-react'
import { motion } from 'framer-motion'

// Фото поверх заглушки. Нет файла — остаётся заглушка, макет не ломается.
export function Picture({ photo, alt, fallback, className = '' }) {
  const [state, setState] = useState('loading')

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {state !== 'ok' &&
        (fallback ?? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-linear-to-br from-bordeaux to-wine p-3 text-center text-cream">
            <Camera size={26} className="text-rose" />
            <span className="font-display text-lg leading-tight">{photo.hint}</span>
            <span className="text-[11px] break-all opacity-70">public/{photo.src}</span>
          </div>
        ))}
      {state !== 'error' && (
        <img
          src={photo.src}
          alt={alt ?? photo.hint}
          loading="lazy"
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
          style={{ objectPosition: photo.focus }}
        />
      )}
    </div>
  )
}

export function Polaroid({ photo, caption, tilt = 0, ratio = 'aspect-[4/5]', className = '' }) {
  return (
    <motion.figure
      className={`rounded-sm bg-cream p-3 pb-2 text-wine shadow-2xl shadow-black/60 ${className}`}
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      whileTap={{ rotate: 0, scale: 1.03 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Picture photo={photo} alt={caption} className={ratio} />
      <figcaption className="px-1 pt-2 text-center font-hand text-2xl leading-tight text-balance">{caption}</figcaption>
    </motion.figure>
  )
}
