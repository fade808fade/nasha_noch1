import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { intro } from '../content.js'
import { Garland } from './Decor.jsx'

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, delay },
})

export default function Intro({ onOpen }) {
  return (
    <motion.section
      className="relative z-10 flex min-h-svh flex-col items-center justify-center px-6 py-24 text-center"
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.8 }}
    >
      <Garland className="absolute top-0 left-0 max-h-32" />
      <motion.div {...rise(0.1)}>
        <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <Heart size={44} className="fill-current text-rose drop-shadow-[0_0_22px_rgba(233,169,180,0.8)]" />
        </motion.div>
      </motion.div>
      <motion.h1 {...rise(0.5)} className="mt-8 max-w-2xl text-4xl italic sm:text-6xl">{intro.title}</motion.h1>
      <motion.p {...rise(1.3)} className="mt-6 max-w-md text-lg text-rose">{intro.text}</motion.p>
      <motion.div {...rise(2)} className="mt-10">
        <motion.button type="button" className="btn-primary" onClick={onOpen} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          {intro.button}
        </motion.button>
      </motion.div>
    </motion.section>
  )
}
