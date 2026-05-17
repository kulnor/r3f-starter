import { useRef } from 'react'
import { useHelper } from '@react-three/drei'
import { useControls, folder } from 'leva'
import type { DirectionalLight } from 'three'
import { DirectionalLightHelper } from 'three'

/**
 * Lighting setup with Leva GUI controls.
 *
 * Provides ambient + directional light with shadow casting.
 * Toggle the directional light helper via Leva for debugging.
 */
export default function Lighting() {
  const directionalLightRef = useRef<DirectionalLight>(null!)

  const { ambientIntensity, dirIntensity, dirPosition, showHelper } =
    useControls('Lighting', {
      ambient: folder({
        ambientIntensity: { value: 0.4, min: 0, max: 2, step: 0.01 },
      }),
      directional: folder({
        dirIntensity: { value: 1.5, min: 0, max: 5, step: 0.01 },
        dirPosition: { value: [4, 6, 4] },
        showHelper: false,
      }),
    })

  // Conditionally show the directional light helper for debugging
  useHelper(
    showHelper ? directionalLightRef : false,
    DirectionalLightHelper,
    1,
    'hotpink'
  )

  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      <directionalLight
        ref={directionalLightRef}
        intensity={dirIntensity}
        position={dirPosition}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
    </>
  )
}
