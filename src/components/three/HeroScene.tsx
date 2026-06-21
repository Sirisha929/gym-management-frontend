import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Environment, MeshDistortMaterial } from '@react-three/drei';
import { Suspense } from 'react';

function Dumbbell() {
  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
      <group rotation={[0.3, 0.6, 0]}>
        {/* bar */}
        <mesh>
          <cylinderGeometry args={[0.12, 0.12, 2.4, 32]} />
          <meshStandardMaterial color="#a78bfa" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* weights */}
        {[-1.1, 1.1].map((x, i) => (
          <group key={i} position={[0, x, 0]}>
            <mesh>
              <cylinderGeometry args={[0.55, 0.55, 0.35, 32]} />
              <MeshDistortMaterial color="#7c3aed" distort={0.15} speed={2} metalness={0.8} roughness={0.15} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.4, 0.4, 0.15, 32]} />
              <meshStandardMaterial color="#f472b6" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <pointLight position={[-5, -3, 2]} intensity={1} color="#f472b6" />
        <Dumbbell />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Suspense>
    </Canvas>
  );
}
