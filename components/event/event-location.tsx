import { ExternalLink, MapPin } from 'lucide-react'

const PLACE = 'RMC Glow Garden'
const query = encodeURIComponent(PLACE)

export function EventLocation() {
  return (
    <section aria-labelledby="location-heading" className="px-6 pt-16 md:pt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2
            id="location-heading"
            className="font-heading text-3xl font-semibold text-balance md:text-5xl"
          >
            Where to find us
          </h2>
          <p className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="size-4 text-primary" aria-hidden="true" />
            {PLACE} · 15 Jan · 4 PM
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border bg-card">
          <iframe
            title={`Map showing ${PLACE}`}
            src={`https://www.google.com/maps?q=${query}&output=embed`}
            className="block aspect-[4/3] w-full md:aspect-[16/7]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="flex justify-center">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Open in Google Maps
            <ExternalLink className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
