import { EventHero } from '@/components/event/event-hero'
import { EventLocation } from '@/components/event/event-location'
import { EventProgram } from '@/components/event/event-program'
import { EventRegistration } from '@/components/event/event-registration'

export default function Page() {
  return (
    <main className="min-h-screen">
      <EventHero />
      <EventProgram />
      <EventLocation />
      <EventRegistration />
      <footer className="px-6 py-10 text-center text-sm text-muted-foreground">
        Cartoon Drawing Event for Children · 15 Jan · 4 PM · RMC Glow Garden
      </footer>
    </main>
  )
}
