import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Component, lazy, Suspense, type ReactNode } from 'react'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'

const Shop = lazy(() => import('@/pages/Shop').then((m) => ({ default: m.Shop })))
const ProductDetail = lazy(() =>
  import('@/pages/ProductDetail').then((m) => ({ default: m.ProductDetail })),
)
const Configurator = lazy(() =>
  import('@/pages/Configurator').then((m) => ({ default: m.Configurator })),
)
const Cart = lazy(() => import('@/pages/Cart').then((m) => ({ default: m.Cart })))
const Enquiry = lazy(() => import('@/pages/Enquiry').then((m) => ({ default: m.Enquiry })))
const Rooms = lazy(() => import('@/pages/Rooms').then((m) => ({ default: m.Rooms })))
const Inspiration = lazy(() =>
  import('@/pages/Rooms').then((m) => ({ default: m.Inspiration })),
)
const ViewInRoom = lazy(() =>
  import('@/pages/ViewInRoom').then((m) => ({ default: m.ViewInRoom })),
)
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })))

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24 flex items-center justify-center text-sm text-stone-500">
      Loading page…
    </div>
  )
}

class AppErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 48, fontFamily: 'system-ui, sans-serif', maxWidth: 480, margin: '10vh auto' }}>
          <h1 style={{ fontSize: 24, marginBottom: 12 }}>Something went wrong</h1>
          <p style={{ color: '#666', marginBottom: 16 }}>The page failed to render. Try refreshing.</p>
          <pre style={{ fontSize: 12, background: '#f5f5f5', padding: 12, overflow: 'auto' }}>
            {this.state.error.message}
          </pre>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            style={{ marginTop: 16, padding: '10px 16px', cursor: 'pointer' }}
          >
            Go home
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Full-screen camera overlay — outside site chrome */}
            <Route path="view-in-room/:productId" element={<ViewInRoom />} />
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="shop" element={<Shop />} />
              <Route path="product/:id" element={<ProductDetail />} />
              <Route path="configurator" element={<Configurator />} />
              <Route path="cart" element={<Cart />} />
              <Route path="enquiry" element={<Enquiry />} />
              <Route path="rooms" element={<Rooms />} />
              <Route path="inspiration" element={<Inspiration />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppErrorBoundary>
  )
}
