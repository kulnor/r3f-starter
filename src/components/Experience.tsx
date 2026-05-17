import { Suspense } from 'react'
import { OrbitControls, Environment } from '@react-three/drei'
import type { PresetsType } from '@react-three/drei/helpers/environment-assets'
import { Perf } from 'r3f-perf'
import { useControls } from 'leva'
import Lighting from './Lighting'
import Scene from './Scene'

/**
 * Experience — the top-level scene wrapper.
 *
 * Standard R3F pattern: Canvas lives in App.tsx,
 * all scene content lives here. Easy to swap scenes.
 *
 * Includes:
 * - Suspense boundary for async drei components (HDRI, loaders)
 * - OrbitControls for camera interaction
 * - Environment HDRI for realistic reflections
 * - r3f-perf overlay (toggleable via Leva)
 * - Lighting and Scene components
 */
export default function Experience() {
  const { showPerf, envPreset } = useControls('Debug', {
    showPerf: false,
    envPreset: {
      value: 'city',
      options: ['city', 'sunset', 'dawn', 'night', 'warehouse', 'forest', 'apartment', 'studio', 'lobby', 'park'],
    },
  })

  return (
    <>
      {/* Performance monitor — toggle via Leva */}
      {showPerf && <Perf position="top-left" />}

      <OrbitControls makeDefault />

      {/* Suspense boundary for async content (Environment HDRI, model loaders, etc.) */}
      <Suspense fallback={null}>
        <Environment preset={envPreset as PresetsType} background={false} />
      </Suspense>

      <Lighting />
      <Scene />
    </>
  )
}
