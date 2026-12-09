import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'

export interface OverlayTransform {
  x: number
  y: number
  rotation: number
  scale: number
}

export const DEFAULT_OVERLAY_TRANSFORM: OverlayTransform = {
  x: 0,
  y: -0.15,
  rotation: 0.35,
  scale: 1,
}

interface GestureSurfaceProps {
  transform: OverlayTransform
  onChange: (next: OverlayTransform) => void
  children: ReactNode
  disabled?: boolean
}

/** One-finger drag + two-finger pinch/rotate — no extra gesture library. */
export function GestureSurface({ transform, onChange, children, disabled }: GestureSurfaceProps) {
  const transformRef = useRef(transform)
  useEffect(() => {
    transformRef.current = transform
  }, [transform])

  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const mode = useRef<'none' | 'drag' | 'pinch'>('none')
  const dragLast = useRef<{ x: number; y: number } | null>(null)
  const pinchStart = useRef<{ dist: number; angle: number; scale: number; rotation: number } | null>(null)

  const syncPointers = (e: ReactPointerEvent) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }

  const clearPointer = (e: ReactPointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size === 0) {
      mode.current = 'none'
      dragLast.current = null
      pinchStart.current = null
    } else if (pointers.current.size === 1) {
      mode.current = 'drag'
      pinchStart.current = null
      const only = [...pointers.current.values()][0]
      dragLast.current = { x: only.x, y: only.y }
    }
  }

  const onPointerDown = (e: ReactPointerEvent) => {
    if (disabled) return
    e.currentTarget.setPointerCapture(e.pointerId)
    syncPointers(e)
    if (pointers.current.size === 1) {
      mode.current = 'drag'
      dragLast.current = { x: e.clientX, y: e.clientY }
    } else if (pointers.current.size === 2) {
      mode.current = 'pinch'
      dragLast.current = null
      const [a, b] = [...pointers.current.values()]
      const dx = b.x - a.x
      const dy = b.y - a.y
      pinchStart.current = {
        dist: Math.hypot(dx, dy) || 1,
        angle: Math.atan2(dy, dx),
        scale: transformRef.current.scale,
        rotation: transformRef.current.rotation,
      }
    }
  }

  const onPointerMove = (e: ReactPointerEvent) => {
    if (disabled || !pointers.current.has(e.pointerId)) return
    syncPointers(e)
    const t = transformRef.current

    if (mode.current === 'drag' && pointers.current.size === 1 && dragLast.current) {
      const dx = e.clientX - dragLast.current.x
      const dy = e.clientY - dragLast.current.y
      dragLast.current = { x: e.clientX, y: e.clientY }
      const k = 0.0035
      onChange({
        ...t,
        x: Math.max(-1.8, Math.min(1.8, t.x + dx * k)),
        y: Math.max(-1.4, Math.min(1.4, t.y - dy * k)),
      })
      return
    }

    if (mode.current === 'pinch' && pointers.current.size === 2 && pinchStart.current) {
      const [a, b] = [...pointers.current.values()]
      const dx = b.x - a.x
      const dy = b.y - a.y
      const dist = Math.hypot(dx, dy) || 1
      const angle = Math.atan2(dy, dx)
      const scaleFactor = dist / pinchStart.current.dist
      const nextScale = Math.max(0.35, Math.min(2.6, pinchStart.current.scale * scaleFactor))
      const nextRot = pinchStart.current.rotation + (angle - pinchStart.current.angle)
      onChange({ ...t, scale: nextScale, rotation: nextRot })
    }
  }

  return (
    <div
      className="absolute inset-0 touch-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={clearPointer}
      onPointerCancel={clearPointer}
      style={{ touchAction: 'none' }}
    >
      {children}
    </div>
  )
}
