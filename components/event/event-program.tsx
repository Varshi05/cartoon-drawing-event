import { Award, ChefHat, Palette, Puzzle } from 'lucide-react'

const steps = [
  {
    icon: Puzzle,
    title: 'Games for parents & children',
    text: 'Children come with their parents and play games together.',
  },
  {
    icon: ChefHat,
    title: 'A small cooking contest',
    text: 'A little cooking contest to enjoy as a family.',
  },
  {
    icon: Palette,
    title: 'Drawing contest',
    text: 'Children draw their favourite cartoon characters.',
  },
  {
    icon: Award,
    title: 'Prizes & certificates',
    text: 'Prizes are given to the children, along with participation certificates.',
  },
]

export function EventProgram() {
  return (
    <section aria-labelledby="program-heading" className="bg-secondary px-6 py-16 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="flex flex-col gap-3 text-center">
          <h2
            id="program-heading"
            className="font-heading text-3xl font-semibold text-balance text-secondary-foreground md:text-5xl"
          >
            What happens on the day
          </h2>
          <p className="text-muted-foreground">In this order, from start to finish.</p>
        </div>

        <ol className="grid gap-4 md:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex flex-col gap-4 rounded-3xl bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-heading text-sm font-medium text-muted-foreground">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="font-heading text-xl font-medium text-card-foreground">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
