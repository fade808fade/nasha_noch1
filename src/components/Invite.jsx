import { ChevronDown, Clock, Heart, Shirt, Users } from 'lucide-react'
import { invite, photos } from '../content.js'
import { Garland } from './Decor.jsx'
import { Polaroid } from './Photo.jsx'
import Reveal from './Reveal.jsx'

const icons = [Shirt, Heart, Users, Clock]

export default function Invite() {
  return (
    <section className="relative flex flex-col items-center px-6 pt-24 pb-24 text-center">
      <Garland className="absolute top-0 left-0 max-h-32" />
      <Reveal>
        <h2 className="max-w-3xl text-4xl sm:text-6xl">{invite.title}</h2>
        <p className="mx-auto mt-5 max-w-md text-rose">{invite.subtitle}</p>
      </Reveal>

      <div className="relative mt-14 w-full max-w-md">
        <div aria-hidden className="absolute -inset-8 rounded-full bg-rose/25 blur-3xl" />
        <Polaroid photo={photos.main} caption={invite.caption} tilt={-2} className="relative" />
      </div>

      <Reveal className="mt-16 w-full max-w-md">
        <dl className="rounded-3xl border border-cream/15 bg-cream/5 px-6 py-3 text-left">
          {invite.details.map(([label, value], i) => {
            const Icon = icons[i % icons.length]
            return (
              <div key={label} className="flex items-start gap-4 border-b border-cream/10 py-4 last:border-0">
                <Icon size={20} className="mt-1 shrink-0 text-candle" />
                <div>
                  <dt className="text-sm text-rose">{label}</dt>
                  <dd className="font-display text-2xl leading-tight">{value}</dd>
                </div>
              </div>
            )
          })}
        </dl>
      </Reveal>

      <a href="#program" className="mt-12 flex flex-col items-center gap-1 text-sm text-cream/70">
        Что нас ждёт
        <ChevronDown className="animate-bounce" />
      </a>
    </section>
  )
}
