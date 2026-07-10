import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, OrbitControls, Sparkles, RoundedBox, Html } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

// The Phone Mockup Component
const Phone = () => {
  const phoneRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (phoneRef.current) {
      // Gentle floating and rotation based on mouse
      phoneRef.current.rotation.y = THREE.MathUtils.lerp(phoneRef.current.rotation.y, (state.mouse.x * Math.PI) / 4, 0.05)
      phoneRef.current.rotation.x = THREE.MathUtils.lerp(phoneRef.current.rotation.x, (state.mouse.y * Math.PI) / 8, 0.05)
    }
  })

  // Basic blue material for the phone body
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
        {/* Phone Body */}
        <RoundedBox args={[3.2, 6.4, 0.3]} radius={0.3} smoothness={4} material={bodyMaterial} receiveShadow castShadow>
          {/* Inner Screen Bezel */}
          <RoundedBox position={[0, 0, 0.151]} args={[3.0, 6.2, 0.02]} radius={0.2} smoothness={4} material={screenEdgeMaterial}>
            {/* Screen Content - Use HTML for ease of styling or a Texture */}
            <mesh position={[0, 0, 0.011]}>
              <planeGeometry args={[2.9, 6.1]} />
              <meshBasicMaterial color="#050816" />
            </mesh>
            
            {/* HTML Content Overlay */}
            <Html transform position={[0, 0, 0.02]} scale={1.1} distanceFactor={1.5} zIndexRange={[100, 0]} className="pointer-events-none">
              <div className="w-[320px] h-[670px] bg-[#050816] rounded-[24px] overflow-hidden flex flex-col items-center justify-center border border-white/5 relative">
                <img src="https://i.postimg.cc/Vk6zvjmD/harshal.png" alt="Harshal Sonar" className="absolute top-8 w-32 h-32 rounded-full object-cover border-4 border-[#1d4ed8]" />
                
                <div className="absolute top-44 text-center">
                  <h3 className="text-white text-xl font-bold">Harshal Sonar</h3>
                  <p className="text-blue-400 text-sm">React Native Dev</p>
                </div>
                
                {/* Fake Code Block */}
                <div className="absolute bottom-10 w-[90%] bg-[#0a0a1a] border border-white/10 p-4 rounded-xl text-left text-xs font-mono text-slate-300">
                  <span className="text-blue-400">const</span> <span className="text-white">developer</span> = {'{'}<br/>
                  &nbsp;&nbsp;name: <span className="text-green-400">'Harshal'</span>,<br/>
                  &nbsp;&nbsp;skills: [<span className="text-green-400">'React Native'</span>]<br/>
                  {'}'};
                </div>
              </div>
            </Html>
          </RoundedBox>
        </RoundedBox>
      </Float>
    </group>
  )
}

const Scene3D = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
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
}

export default Scene3D
