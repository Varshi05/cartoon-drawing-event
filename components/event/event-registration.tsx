import { MessageCircle } from 'lucide-react'

export function EventRegistration() {
  return (
    <section aria-labelledby="register-heading" className="px-6 py-16 md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground md:px-12">
        <MessageCircle className="size-10" aria-hidden="true" />
        <h2 id="register-heading" className="font-heading text-3xl font-semibold text-balance md:text-5xl">
          How to register
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-pretty">
          The day before the event, a registration link will be sent to parents on WhatsApp. Please
          register using <strong>your name</strong> and <strong>your child&apos;s name</strong>.
        </p>
      </div>
    </section>
  )
}
