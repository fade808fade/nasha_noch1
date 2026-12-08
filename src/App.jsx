import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Sky, TapHearts } from './components/Decor.jsx'
import MusicButton from './components/MusicButton.jsx'
import Intro from './components/Intro.jsx'
import Invite from './components/Invite.jsx'
import Program from './components/Program.jsx'
import About from './components/About.jsx'
import Finale from './components/Finale.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)

  // Каждый переход между вступлением и историей начинается сверху
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [opened])

  return (
    <MotionConfig reducedMotion="user">
      <div className="sky relative min-h-svh overflow-x-clip">
        <Sky />
        <TapHearts />
        <MusicButton />
        <AnimatePresence mode="wait">
          {!opened ? (
            <Intro key="intro" onOpen={() => setOpened(true)} />
          ) : (
            <motion.main
              key="story"
              className="relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <Invite />
              <Program />
              <About />
              <Finale onRestart={() => setOpened(false)} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
