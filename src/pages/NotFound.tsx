import { Link } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { routeSeo } from '@/data/seo'
import { Button } from '@/components/ui/Button'

export function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center">
      <SeoHead meta={routeSeo.notFound} />
      <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-3">404</p>
      <h1 className="font-display text-3xl sm:text-4xl text-ink mb-4">Page not found</h1>
      <p className="text-stone-600 leading-relaxed mb-8">
        The page you requested does not exist. Explore Bhairam’s interactive 3D furniture configurator, room planner, or product catalogue.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/">
          <Button>Go to home</Button>
        </Link>
        <Link to="/shop">
          <Button variant="outline">Browse catalogue</Button>
        </Link>
        <Link to="/configurator">
          <Button variant="outline">Open 3D planner</Button>
        </Link>
      </div>
    </div>
  )
}
