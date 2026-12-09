import { Suspense, useEffect, useMemo } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { FurnitureModel } from '@/three/FurnitureModel'
import type { ColorId, Dimensions, HandleId, MaterialId } from '@/types/product'
import type { OverlayTransform } from '@/components/ar/GestureSurface'

interface CameraFurnitureSceneProps {
  type: string
  dimensions: Dimensions
  materialId: MaterialId
  colorId: ColorId
  handleId?: HandleId
  transform: OverlayTransform
}

function LightweightLights() {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[2, 4, 3]} intensity={0.9} />
    </>
  )
}

function FitCamera() {
  const { camera, size } = useThree()
  useEffect(() => {
    camera.position.set(0, 1.1, 3.2)
    camera.lookAt(0, 0.7, 0)
    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])
  return null
}

function FurnitureOverlay({ type, dimensions, materialId, colorId, handleId, transform }: CameraFurnitureSceneProps) {
  return (
    <group
      position={[transform.x, transform.y, 0]}
      rotation={[0, transform.rotation, 0]}
      scale={transform.scale}
    >
      <FurnitureModel
        type={type}
        dimensions={dimensions}
        materialId={materialId}
        colorId={colorId}
        handleId={handleId}
      />
    </group>
  )
}

interface CameraFurnitureCanvasProps {
  type: string
  dimensions: Dimensions
  materialId: MaterialId
  colorId: ColorId
  handleId?: HandleId
  transform: OverlayTransform
  onReady?: () => void
}

export function CameraFurnitureCanvas({
  type,
  dimensions,
  materialId,
  colorId,
  handleId,
  transform,
  onReady,
}: CameraFurnitureCanvasProps) {
  const sceneKey = useMemo(
    () => `${type}-${dimensions.width}-${dimensions.height}-${dimensions.depth}-${materialId}-${colorId}-${handleId ?? ''}`,
    [type, dimensions, materialId, colorId, handleId],
  )

  return (
    <Canvas
      key={sceneKey}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: false,
      }}
      camera={{ position: [0, 1.1, 3.2], fov: 42, near: 0.1, far: 40 }}
      style={{ background: 'transparent', pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        onReady?.()
      }}
    >
      <Suspense fallback={null}>
        <FitCamera />
        <LightweightLights />
        <FurnitureOverlay
          type={type}
          dimensions={dimensions}
          materialId={materialId}
          colorId={colorId}
          handleId={handleId}
          transform={transform}
        />
      </Suspense>
    </Canvas>
  )
}
