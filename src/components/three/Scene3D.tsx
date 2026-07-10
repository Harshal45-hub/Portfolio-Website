import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment, Float, OrbitControls, Sparkles, RoundedBox,
  RenderTexture, Text, OrthographicCamera, useTexture
} from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

// Phone screen world-unit dimensions — must match planeGeometry args
const SW = 2.9
const SH = 6.1

// ─── Skill Pill ───────────────────────────────────────────────────────────────
const SkillPill = ({ label, x, y }: { label: string; x: number; y: number }) => {
  const w = label.length * 0.083 + 0.28
  return (
    <group position={[x, y, 0]}>
      <mesh>
        <planeGeometry args={[w, 0.22]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>
      <Text fontSize={0.1} color="#cbd5e1" anchorX="center" anchorY="middle" position={[0, 0, 0.001]}>
        {label}
      </Text>
    </group>
  )
}

// ─── Screen Content (rendered into RenderTexture) ────────────────────────────
// Coordinate space: X ∈ [-SW/2, SW/2] = [-1.45, 1.45]
//                   Y ∈ [-SH/2, SH/2] = [-3.05,  3.05]
const ScreenContent = ({ texture }: { texture: THREE.Texture }) => (
  <>
    <color attach="background" args={['#050816']} />
    <ambientLight intensity={5} />

    {/* Blue glow ring around photo */}
    <mesh position={[0, 2.0, 0]}>
      <ringGeometry args={[0.5, 0.63, 64]} />
      <meshBasicMaterial color="#1d4ed8" />
    </mesh>

    {/* Profile photo */}
    <mesh position={[0, 2.0, 0.001]}>
      <circleGeometry args={[0.5, 64]} />
      <meshBasicMaterial map={texture} />
    </mesh>

    {/* Name */}
    <Text position={[0, 1.22, 0]} fontSize={0.21} color="#ffffff" anchorX="center" anchorY="middle">
      Harshal Sonar
    </Text>

    {/* Role */}
    <Text position={[0, 0.93, 0]} fontSize={0.13} color="#60a5fa" anchorX="center" anchorY="middle">
      React Native Dev
    </Text>

    {/* Divider */}
    <mesh position={[0, 0.72, 0]}>
      <planeGeometry args={[0.4, 0.01]} />
      <meshBasicMaterial color="#3b82f6" transparent opacity={0.3} />
    </mesh>

    {/* Skill pills — row 1 */}
    <SkillPill label="React Native" x={-0.52} y={0.37} />
    <SkillPill label="TypeScript"   x={ 0.6}  y={0.37} />

    {/* Skill pills — row 2 */}
    <SkillPill label="Node.js"  x={-0.65} y={0.1} />
    <SkillPill label="Firebase" x={ 0.12} y={0.1} />
    <SkillPill label="MongoDB"  x={ 0.72} y={-0.17} />

    {/* Code block background */}
    <mesh position={[0, -1.58, 0]}>
      <planeGeometry args={[2.7, 1.35]} />
      <meshBasicMaterial color="#0a0a1a" />
    </mesh>

    {/* Code block top border */}
    <mesh position={[0, -0.905, 0.001]}>
      <planeGeometry args={[2.7, 0.012]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.06} />
    </mesh>

    {/* Code text */}
    <Text
      position={[-1.2, -1.03, 0.001]}
      fontSize={0.107}
      color="#94a3b8"
      anchorX="left"
      anchorY="top"
      maxWidth={2.35}
      lineHeight={1.65}
    >
      {`const developer = {\n  name: 'Harshal',\n  role: 'RN Dev',\n  skills: ['RN', 'TS']\n};`}
    </Text>
  </>
)

// Suspense boundary so useTexture can load
const PhoneScreen = () => {
  const texture = useTexture('https://i.postimg.cc/Vk6zvjmD/harshal.png')
  return <ScreenContent texture={texture} />
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────
const Phone = () => {
  const phoneRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (phoneRef.current) {
      phoneRef.current.rotation.y = THREE.MathUtils.lerp(
        phoneRef.current.rotation.y,
        (state.mouse.x * Math.PI) / 4,
        0.05
      )
      phoneRef.current.rotation.x = THREE.MathUtils.lerp(
        phoneRef.current.rotation.x,
        (state.mouse.y * Math.PI) / 8,
        0.05
      )
    }
  })

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: '#0a1020',
    roughness: 0.2,
    metalness: 0.8,
    emissive: '#1d4ed8',
    emissiveIntensity: 0.05,
  })

  const screenEdgeMaterial = new THREE.MeshStandardMaterial({
    color: '#050816',
    roughness: 0.1,
    metalness: 0.9,
    emissive: '#1d4ed8',
    emissiveIntensity: 0.2,
  })

  return (
    <group ref={phoneRef} position={[2.5, 0, 0]} dispose={null}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Phone body */}
        <RoundedBox args={[3.2, 6.4, 0.3]} radius={0.3} smoothness={4} material={bodyMaterial} receiveShadow castShadow>
          {/* Screen bezel */}
          <RoundedBox position={[0, 0, 0.151]} args={[3.0, 6.2, 0.02]} radius={0.2} smoothness={4} material={screenEdgeMaterial}>

            {/* Phone screen plane with RenderTexture — zero margin, perfect fit */}
            <mesh position={[0, 0, 0.011]}>
              <planeGeometry args={[SW, SH]} />
              <meshBasicMaterial>
                <RenderTexture attach="map" anisotropy={16}>
                  {/*
                    OrthographicCamera frustum exactly matches the screen plane:
                      left=-1.45  right=1.45  →  width  = 2.9 = SW  ✓
                      bottom=-3.05 top=3.05   →  height = 6.1 = SH  ✓
                    Every world-unit in the texture maps 1:1 to the plane.
                  */}
                  <OrthographicCamera
                    makeDefault
                    left={-SW / 2}
                    right={SW / 2}
                    top={SH / 2}
                    bottom={-SH / 2}
                    near={0.1}
                    far={100}
                    position={[0, 0, 10]}
                  />
                  <Suspense fallback={null}>
                    <PhoneScreen />
                  </Suspense>
                </RenderTexture>
              </meshBasicMaterial>
            </mesh>

          </RoundedBox>
        </RoundedBox>
      </Float>
    </group>
  )
}

// ─── Scene ────────────────────────────────────────────────────────────────────
const Scene3D = () => (
  <div className="absolute inset-0 w-full h-full">
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#1d4ed8" />
        <pointLight position={[5, 5, 5]} intensity={0.3} color="#7c3aed" />

        <Phone />

        <Sparkles count={60} scale={10} size={1.5} speed={0.3} color="#60a5fa" />
        <Environment preset="night" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Suspense>
    </Canvas>
  </div>
)

export default Scene3D
