import { Link } from 'react-router-dom'
import { roomPresets, inspirationRooms } from '@/data/rooms'
import { Button } from '@/components/ui/Button'
import { useRoomStore } from '@/store/roomStore'
import { SeoHead } from '@/components/seo/SeoHead'
import { FaqSection } from '@/components/seo/FaqSection'
import { routeSeo } from '@/data/seo'
import { inspirationFaqs, roomsFaqs } from '@/data/faqs'
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from '@/utils/schema'

const roomsSchemas = [
  buildWebPageSchema({
    path: routeSeo.rooms.path,
    title: routeSeo.rooms.title,
    description: routeSeo.rooms.description,
    breadcrumbId: 'https://bhairam.in/rooms#breadcrumb',
  }),
  buildBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Room Ideas', path: '/rooms' },
    ],
    '/rooms',
  ),
  buildCollectionPageSchema({
    path: '/rooms',
    name: 'Bhairam 3D Room Ideas & Starter Layouts',
    description: routeSeo.rooms.description,
    items: roomPresets.map((r) => ({
      name: r.name,
      path: '/configurator',
      image: r.image,
    })),
  }),
  buildFaqSchema(roomsFaqs, '/rooms'),
]

const inspirationSchemas = [
  buildWebPageSchema({
    path: routeSeo.inspiration.path,
    title: routeSeo.inspiration.title,
    description: routeSeo.inspiration.description,
    breadcrumbId: 'https://bhairam.in/inspiration#breadcrumb',
  }),
  buildBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Inspiration', path: '/inspiration' },
    ],
    '/inspiration',
  ),
  buildFaqSchema(inspirationFaqs, '/inspiration'),
]

export function Rooms() {
  const loadPreset = useRoomStore((s) => s.loadPreset)

  return (
    <div>
      <SeoHead meta={routeSeo.rooms} schemas={roomsSchemas} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">Rooms</p>
          <h1 className="font-display text-3xl sm:text-4xl text-ink">3D room ideas &amp; starter layouts</h1>
          <p className="mt-3 text-stone-600 leading-relaxed">
            Start from a curated layout or an empty studio. Open any room in the 3D planner to rearrange furniture.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {roomPresets.map((room, i) => (
            <article key={room.id} className="group">
              <div className="aspect-[4/3] mb-4 overflow-hidden bg-sand">
                <img
                  src={room.image}
                  alt={`${room.name} 3D room layout (${room.size.width}m × ${room.size.depth}m, ${room.items.length} starter pieces) — ${room.description}`}
                  width={640}
                  height={480}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <h2 className="font-display text-xl text-ink">{room.name}</h2>
              <p className="text-sm text-stone-600 mt-1 mb-4">{room.description}</p>
              <p className="text-xs text-stone-500 mb-4">
                {room.size.width}m × {room.size.depth}m · {room.items.length} starter piece{room.items.length === 1 ? '' : 's'}
              </p>
              <Link
                to="/configurator"
                onClick={() => loadPreset(room.id)}
              >
                <Button variant="outline" size="sm">
                  Open in planner
                </Button>
              </Link>
            </article>
          ))}
        </div>
      </div>

      <FaqSection
        items={roomsFaqs}
        heading="Room layout FAQs"
        intro="Learn how starter presets, room dimensions, and multi-piece quotes work in Bhairam."
      />
    </div>
  )
}

export function Inspiration() {
  return (
    <div>
      <SeoHead meta={routeSeo.inspiration} schemas={inspirationSchemas} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">Inspiration</p>
          <h1 className="font-display text-3xl sm:text-4xl text-ink">Interior mood boards &amp; spaces worth lingering in</h1>
          <p className="mt-3 text-stone-600 leading-relaxed">
            Curated furniture combinations from the Bhairam collection — open any preset to shop or arrange in 3D.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {inspirationRooms.map((room, i) => (
            <Link key={room.id} to="/rooms" className="group block">
              <div className="aspect-[16/10] mb-4 overflow-hidden bg-sand">
                <img
                  src={room.image}
                  alt={`${room.title} ${room.category.toLowerCase()} furniture mood board — ${room.description}`}
                  width={640}
                  height={400}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <p className="text-[11px] uppercase tracking-wider text-stone-500">{room.category}</p>
              <h2 className="font-display text-2xl text-ink mt-1 group-hover:text-walnut transition-colors">{room.title}</h2>
              <p className="text-sm text-stone-600 mt-1">{room.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/configurator">
            <Button size="lg">Try the 3D planner</Button>
          </Link>
        </div>
      </div>

      <FaqSection
        items={inspirationFaqs}
        heading="Inspiration & styling FAQs"
        intro="How to turn Bhairam mood boards into interactive 3D room plans with customized materials."
      />
    </div>
  )
}
