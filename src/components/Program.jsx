import { photos, program } from '../content.js'
import { CandleRoom, Carbonara, Ticket } from './Art.jsx'
import { Picture, Polaroid } from './Photo.jsx'
import Reveal from './Reveal.jsx'

function Card({ number, title, text, children, visual, note, flip = false }) {
  return (
    <article className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <Reveal className={flip ? 'md:order-2' : ''}>
        {visual}
        <span className="mt-8 block font-display text-6xl text-rose/50 italic">{number}</span>
        <h3 className="mt-2 text-4xl">{title}</h3>
        {note && <p className="mt-3 font-hand text-3xl text-candle">{note}</p>}
        <p className="mt-4 max-w-md leading-relaxed text-cream/85">{text}</p>
      </Reveal>
      <div className={flip ? 'md:order-1' : ''}>{children}</div>
    </article>
  )
}

const frame = 'rounded-3xl border border-cream/15 shadow-2xl shadow-black/50'

export default function Program() {
  const { cooking, movie, relax } = program

  return (
    <section id="program" className="mx-auto max-w-5xl scroll-mt-6 px-6 py-20">
      <Reveal className="mb-20 text-center">
        <h2 className="text-5xl italic sm:text-6xl">{program.title}</h2>
      </Reveal>

      <div className="space-y-32">
        <Card
          number="01"
          title={cooking.title}
          text={cooking.text}
          visual={<Picture photo={photos.carbonara} fallback={<Carbonara />} className={`aspect-[4/3] ${frame}`} />}
        >
          <Polaroid photo={photos.portrait} caption={cooking.caption} tilt={4} className="mx-auto w-64" />
        </Card>

        <Card number="02" title={movie.title} text={movie.text} flip note={`фильм «${movie.film}»`}>
          {/* Страница личного киноальбома: постер и она */}
          <div className="flex items-center justify-center">
            <Reveal className="w-[46%] max-w-56 shrink-0 -rotate-3">
              <Picture photo={photos.poster} alt={`Фильм «${movie.film}»`} fallback={<Ticket film={movie.film} />} className="aspect-[2/3] rounded-lg shadow-2xl shadow-black/60" />
            </Reveal>
            <Polaroid photo={photos.smile} caption={movie.caption} tilt={5} className="z-10 ml-1 w-[54%] max-w-64" />
          </div>
        </Card>

        <Card
          number="03"
          title={relax.title}
          text={relax.text}
          visual={<Picture photo={photos.room} fallback={<CandleRoom />} className={`aspect-[4/3] ${frame}`} />}
        >
          <Reveal className="mx-auto max-w-72 text-center">
            <figure>
              <div className="rounded-t-full rounded-b-3xl border border-candle/60 p-3 shadow-[0_30px_80px_-20px_rgba(255,201,120,0.35)]">
                <Picture photo={photos.beautiful} className="aspect-[3/4] rounded-t-full rounded-b-2xl" />
              </div>
              <figcaption className="mt-5 font-hand text-2xl leading-tight text-balance text-rose">{relax.caption}</figcaption>
            </figure>
          </Reveal>
        </Card>
      </div>
    </section>
  )
}
