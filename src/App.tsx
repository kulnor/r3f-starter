import { Canvas } from '@react-three/fiber'
import { Leva } from 'leva'
import { A11yAnnouncer } from '@react-three/a11y'
import Experience from './components/Experience'

/**
 * App — root component.
 *
 * Canvas configuration:
 * - shadows: enables shadow mapping
 * - dpr: clamps device pixel ratio for retina displays (perf vs quality)
 * - gl: WebGL context options (antialias, toneMapping, outputColorSpace)
 * - camera: initial camera position and field of view
 */
function App() {
  return (
    <>
      <Leva collapsed />
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
        }}
        camera={{ position: [5, 4, 5], fov: 30 }}
      >
        <Experience />
      </Canvas>
      {/* A11y announcer — reads 3D content descriptions to screen readers */}
      <A11yAnnouncer />
    </>
  )
}

export default App