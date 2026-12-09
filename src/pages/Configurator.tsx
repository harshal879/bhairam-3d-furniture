import { lazy, Suspense, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { RoomToolbar, RoomSidePanel, RoomPropertiesPanel } from '@/components/room/RoomPanels'
import { useRoomStore } from '@/store/roomStore'
import { getProductById } from '@/data/products'
import { formatINR } from '@/utils/pricing'
import { SeoHead } from '@/components/seo/SeoHead'
import { FaqSection } from '@/components/seo/FaqSection'
import { routeSeo } from '@/data/seo'
import { configuratorFaqs } from '@/data/faqs'
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from '@/utils/schema'

const LazyRoomCanvas = lazy(() =>
  import('@/components/room/RoomCanvas').then((m) => ({ default: m.RoomCanvas })),
)

const configuratorSchemas = [
  buildWebPageSchema({
    path: routeSeo.configurator.path,
    title: routeSeo.configurator.title,
    description: routeSeo.configurator.description,
    breadcrumbId: 'https://bhairam.in/configurator#breadcrumb',
  }),
  buildBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: '3D Room Planner', path: '/configurator' },
    ],
    '/configurator',
  ),
  buildFaqSchema(configuratorFaqs, '/configurator'),
]

export function Configurator() {
  const [params] = useSearchParams()
  const productParam = params.get('product')
  const addProduct = useRoomStore((s) => s.addProduct)
  const loadPreset = useRoomStore((s) => s.loadPreset)
  const items = useRoomStore((s) => s.items)
  const roomTotal = useRoomStore((s) => s.roomTotal())

  useEffect(() => {
    if (productParam && getProductById(productParam)) {
      const exists = useRoomStore.getState().items.some((i) => i.productId === productParam)
      if (!exists) addProduct(productParam)
    }
  }, [productParam, addProduct])

  return (
    <div>
      <SeoHead meta={routeSeo.configurator} schemas={configuratorSchemas} />

      <section className="flex flex-col" style={{ height: 'calc(100vh - 4rem)', minHeight: '540px' }}>
        <div className="shrink-0 px-4 sm:px-6 py-3 border-b border-stone-200 bg-cream flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-xl sm:text-2xl text-ink">3D Room Planner</h1>
            <p className="text-xs text-stone-500 mt-0.5">
              {items.length} piece{items.length === 1 ? '' : 's'} · {formatINR(roomTotal)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <a
              href="#faq"
              className="px-3 py-1.5 border border-stone-300 rounded-sm hover:bg-stone-50 text-stone-700"
            >
              Guide &amp; FAQs
            </a>
            <button
              type="button"
              onClick={() => loadPreset('living-modern')}
              className="px-3 py-1.5 border border-stone-300 rounded-sm hover:bg-stone-50"
            >
              Load living room
            </button>
            <Link to="/enquiry" className="px-3 py-1.5 bg-ink text-cream rounded-sm hover:bg-stone-800">
              Enquire about room
            </Link>
          </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          <RoomSidePanel />
          <div className="flex-1 relative min-h-[45vh] lg:min-h-0">
            <RoomToolbar />
            <Suspense
              fallback={
                <div className="absolute inset-0 skeleton flex items-center justify-center text-sm text-stone-600">
                  Loading 3D Room Planner…
                </div>
              }
            >
              <LazyRoomCanvas className="absolute inset-0" />
            </Suspense>
          </div>
          <RoomPropertiesPanel />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16 border-t border-stone-200">
        <div className="max-w-2xl mb-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">How it works</p>
          <h2 className="font-display text-2xl sm:text-3xl text-ink">Plan furniture placement at true millimetre-to-metre scale</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          <article className="border border-stone-200 p-5 bg-white/50 rounded-sm">
            <h3 className="font-display text-lg text-ink mb-2">1. Add pieces or load a preset</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Start with Modern Living (5.5m × 4.5m), Calm Bedroom (4.2m × 3.8m), or add catalogue pieces from the left panel.
            </p>
          </article>
          <article className="border border-stone-200 p-5 bg-white/50 rounded-sm">
            <h3 className="font-display text-lg text-ink mb-2">2. Move, rotate &amp; switch finishes</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Drag furniture across the room grid, rotate in 45° increments, and swap wood veneers or upholstery colours live.
            </p>
          </article>
          <article className="border border-stone-200 p-5 bg-white/50 rounded-sm">
            <h3 className="font-display text-lg text-ink mb-2">3. Review total &amp; enquire</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Track estimated INR totals automatically in the toolbar, copy a shareable link, or send the whole room for a quote.
            </p>
          </article>
        </div>
      </section>

      <FaqSection
        items={configuratorFaqs}
        heading="3D Room Planner FAQs"
        intro="Everything you need to know about spatial scale, controls, room presets, and sharing layouts."
      />
    </div>
  )
}
