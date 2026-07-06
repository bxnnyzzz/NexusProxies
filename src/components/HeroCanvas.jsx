import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function ParticleGlobe({ mouseRef }) {
  const pointsRef = useRef()
  const { size } = useThree()

  const { positions, colors, originalPositions } = useMemo(() => {
    const count = 3200
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const originalPositions = new Float32Array(count * 3)
    const radius = 2.4

    const violet = new THREE.Color('#E63946')
    const magenta = new THREE.Color('#C1121F')
    const cyan = new THREE.Color('#FF8C96')
    const white = new THREE.Color('#F5F0EB')

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      const jitter = 0.06

      const x = radius * Math.sin(phi) * Math.cos(theta) + (Math.random() - 0.5) * jitter
      const y = radius * Math.cos(phi) + (Math.random() - 0.5) * jitter
      const z = radius * Math.sin(phi) * Math.sin(theta) + (Math.random() - 0.5) * jitter

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
      originalPositions[i * 3] = x
      originalPositions[i * 3 + 1] = y
      originalPositions[i * 3 + 2] = z

      const t = Math.random()
      let col
      if (t < 0.5) col = violet.clone().lerp(magenta, t * 2)
      else if (t < 0.8) col = magenta.clone().lerp(cyan, (t - 0.5) * (1 / 0.3))
      else col = cyan.clone().lerp(white, (t - 0.8) * 5)

      const brightness = 0.6 + Math.random() * 0.4
      colors[i * 3] = col.r * brightness
      colors[i * 3 + 1] = col.g * brightness
      colors[i * 3 + 2] = col.b * brightness
    }

    return { positions, colors, originalPositions }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return

    const time = state.clock.getElapsedTime()
    const mx = (mouseRef.current[0] / size.width - 0.5) * 2
    const my = -(mouseRef.current[1] / size.height - 0.5) * 2

    pointsRef.current.rotation.y = time * 0.06 + mx * 0.3
    pointsRef.current.rotation.x = my * 0.18

    const posArr = pointsRef.current.geometry.attributes.position.array
    const count = posArr.length / 3

    for (let i = 0; i < count; i++) {
      const ox = originalPositions[i * 3]
      const oy = originalPositions[i * 3 + 1]
      const oz = originalPositions[i * 3 + 2]

      const wave = Math.sin(time * 0.8 + i * 0.003) * 0.012
      posArr[i * 3] = ox + wave
      posArr[i * 3 + 1] = oy + Math.sin(time * 0.6 + i * 0.005) * 0.012
      posArr[i * 3 + 2] = oz + Math.cos(time * 0.7 + i * 0.004) * 0.012
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={colors.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        vertexColors
        transparent
        opacity={0.88}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function AmbientRings({ mouseRef }) {
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const { size } = useThree()

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    const mx = (mouseRef.current[0] / size.width - 0.5) * 0.5
    const my = -(mouseRef.current[1] / size.height - 0.5) * 0.5

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.12 + my * 0.3
      ring1Ref.current.rotation.z = time * 0.08 + mx * 0.2
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -time * 0.09 + my * 0.25
      ring2Ref.current.rotation.y = time * 0.11 + mx * 0.2
    }
  })

  return (
    <>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.8, 0.004, 6, 180]} />
        <meshBasicMaterial color="#E63946" transparent opacity={0.16} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.1, 0.003, 6, 180]} />
        <meshBasicMaterial color="#C1121F" transparent opacity={0.1} />
      </mesh>
    </>
  )
}

export default function HeroCanvas({ mouseRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 52 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.3} />
      <ParticleGlobe mouseRef={mouseRef} />
      <AmbientRings mouseRef={mouseRef} />
    </Canvas>
  )
}
