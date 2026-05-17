import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useControls, folder } from 'leva'
import { A11y } from '@react-three/a11y'
import type { Mesh } from 'three'

/**
 * Scene objects — the main 3D content.
 *
 * Contains a rotating box with Leva-controllable properties
 * and a ground plane that receives shadows.
 */
export default function Scene() {
  const meshRef = useRef<Mesh>(null!)

  const { color, roughness, metalness, wireframe, speed } = useControls(
    'Box',
    {
      material: folder({
        color: '#6a5acd',
        roughness: { value: 0.3, min: 0, max: 1, step: 0.01 },
        metalness: { value: 0.5, min: 0, max: 1, step: 0.01 },
        wireframe: false,
      }),
      animation: folder({
        speed: { value: 0.4, min: 0, max: 3, step: 0.01 },
      }),
    }
  )

  useFrame((_state, delta) => {
    meshRef.current.rotation.y += delta * speed
  })

  return (
    <>
      {/* Main box — accessible with a11y description */}
      <A11y role="content" description="A rotating 3D box">
        <mesh ref={meshRef} position-y={0.75} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={color}
            roughness={roughness}
            metalness={metalness}
            wireframe={wireframe}
          />
        </mesh>
      </A11y>

      {/* Ground plane to receive shadows */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      {/* Grid helper for spatial reference */}
      <gridHelper args={[10, 10, '#444466', '#222233']} />
    </>
  )
}
