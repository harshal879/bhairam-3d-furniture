import type { FaqItem } from '@/data/faqs'

interface FaqSectionProps {
  eyebrow?: string
  heading?: string
  intro?: string
  items: FaqItem[]
  id?: string
  tone?: 'cream' | 'sand'
}

export function FaqSection({
  eyebrow = 'FAQ',
  heading = 'Frequently asked questions',
  intro,
  items,
  id = 'faq',
  tone = 'sand',
}: FaqSectionProps) {
  if (items.length === 0) return null

  return (
    <section
      id={id}
      className={[
        'scroll-mt-20 border-t border-stone-200',
        tone === 'sand' ? 'bg-sand/45' : 'bg-cream',
      ].join(' ')}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">{eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink">{heading}</h2>
          {intro && <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">{intro}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item) => (
            <article
              key={item.question}
              className="border border-stone-200 bg-cream/80 p-6 rounded-sm"
            >
              <h3 className="font-display text-lg sm:text-xl text-ink mb-2.5 leading-snug">
                {item.question}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
