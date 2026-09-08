import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";

function FloatingForms() {
  const group = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const crystal = useRef<Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!group.current || !ring.current || !crystal.current) return;
    const elapsed = state.clock.getElapsedTime();
    group.current.rotation.y += (pointer.x * 0.16 - group.current.rotation.y) * 0.025;
    group.current.rotation.x += (-pointer.y * 0.1 - group.current.rotation.x) * 0.025;
    group.current.position.y = Math.sin(elapsed * 0.38) * 0.12;
    ring.current.rotation.x += delta * 0.09;
    ring.current.rotation.z += delta * 0.06;
    crystal.current.rotation.y -= delta * 0.08;
    crystal.current.position.y = -0.75 + Math.sin(elapsed * 0.55) * 0.09;
  });

  return (
    <group ref={group} position={[0.25, 0, 0]} scale={1.55}>
      <mesh position={[0.55, 0.55, 0]} scale={1.15}>
        <sphereGeometry args={[1, 96, 96]} />
        <meshPhysicalMaterial
          color="#6c4dff"
          emissive="#28156f"
          emissiveIntensity={0.75}
          transmission={0.55}
          thickness={1.6}
          roughness={0.08}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.86}
        />
      </mesh>

      <mesh ref={ring} position={[-1.15, 0.35, -0.3]} rotation={[0.7, 0.2, 0.35]}>
        <torusKnotGeometry args={[0.62, 0.15, 160, 24, 2, 3]} />
        <meshPhysicalMaterial
          color="#b7aaff"
          emissive="#5b3fe0"
          emissiveIntensity={0.45}
          transmission={0.32}
          roughness={0.14}
          metalness={0.38}
          clearcoat={1}
          transparent
          opacity={0.72}
        />
      </mesh>

      <mesh ref={crystal} position={[1.45, -0.75, -0.45]} rotation={[0.35, 0.7, 0.2]}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshPhysicalMaterial
          color="#765cff"
          emissive="#3b2a9e"
          emissiveIntensity={0.7}
          transmission={0.2}
          roughness={0.18}
          metalness={0.5}
          flatShading
          transparent
          opacity={0.78}
        />
      </mesh>
    </group>
  );
}

export default function HeroScene3D() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 5, 5]} intensity={4.5} color="#e8e4ff" />
        <pointLight position={[-3, -1, 3]} intensity={9} color="#6c4dff" />
        <pointLight position={[2, -3, 1]} intensity={5} color="#bbaeff" />
        <FloatingForms />
      </Canvas>
    </div>
  );
}