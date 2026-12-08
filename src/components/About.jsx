import { motion } from 'framer-motion'
import { about, photos } from '../content.js'
import { Polaroid } from './Photo.jsx'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32 text-center">
      <Reveal>
        <h2 className="text-4xl italic sm:text-5xl">{about.title}</h2>
      </Reveal>

      {/* Слова проявляются по одному, как будто их пишут прямо сейчас */}
      <motion.p
        className="mt-10 font-display text-2xl leading-relaxed sm:text-3xl"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ staggerChildren: 0.11 }}
      >
        {about.text.split(' ').map((word, i) => (
          <motion.span key={i} variants={{ hidden: { opacity: 0.08 }, shown: { opacity: 1 } }} transition={{ duration: 0.7 }}>
            {word}{' '}
          </motion.span>
        ))}
      </motion.p>

      <div className="mt-16 flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-center sm:gap-6">
        <Polaroid photo={photos.memory1} caption={about.captions[0]} tilt={-5} className="w-64 sm:w-72" />
        <Polaroid photo={photos.memory2} caption={about.captions[1]} tilt={4} className="w-64 sm:mt-12 sm:w-72" />
      </div>
    </section>
  )
}
