import Image from 'next/image'
import { CalendarDays, Clock, MapPin, Users } from 'lucide-react'

const details = [
  { icon: CalendarDays, label: 'Date', value: '15 Jan' },
  { icon: Clock, label: 'Time', value: '4 PM' },
  { icon: MapPin, label: 'Place', value: 'RMC Glow Garden' },
  { icon: Users, label: 'Children', value: 'Ages 1–12' },
]

export function EventHero() {
  return (
    <header className="px-6 pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 text-center">
        <p className="rounded-full bg-secondary px-4 py-1.5 text-sm font-bold text-secondary-foreground">
          For children &amp; their parents
        </p>
        <h1 className="font-heading text-5xl leading-tight font-semibold text-balance text-foreground md:text-7xl">
          Cartoon Drawing Event <span className="text-primary">for Children</span>
        </h1>
        <p className="-mt-6 font-heading text-xl font-medium text-primary md:text-2xl">
          Registration link comes via WhatsApp
        </p>
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Bring your little ones for an afternoon of games together, a small cooking contest, and a
          drawing contest where every child draws their favourite cartoon.
        </p>

        <dl className="grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
          {details.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 rounded-2xl border bg-card px-4 py-5"
            >
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <dt className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                {label}
              </dt>
              <dd className="font-heading text-lg font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="w-full overflow-hidden rounded-3xl bg-secondary">
          <Image
            src="/images/kids-drawing.png"
            alt="Illustration of children drawing cartoons at a garden table with a parent"
            width={1536}
            height={1024}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </header>
  )
}
