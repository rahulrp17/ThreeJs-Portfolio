import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";

// slow continuous spin for the wireframe shell and rings
const Spin = ({ children, speed = 0.25, ...props }) => {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed;
  });

  return (
    <group ref={ref} {...props}>
      {children}
    </group>
  );
};

const Orb = () => (
  <Float speed={1.25} rotationIntensity={0.85} floatIntensity={1.5}>
    <mesh>
      <sphereGeometry args={[1.12, 64, 64]} />
      <MeshDistortMaterial
        color="#0072ff"
        distort={0.32}
        speed={1.7}
        roughness={0.24}
        metalness={0.6}
        emissive="#00c6ff"
        emissiveIntensity={0.2}
      />
    </mesh>

    <Spin speed={0.32}>
      <mesh>
        <icosahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial color="#00c6ff" wireframe transparent opacity={0.32} />
      </mesh>
    </Spin>

    <Spin speed={-0.24} rotation={[1.15, 0.4, 0.3]}>
      <mesh>
        <torusGeometry args={[2.15, 0.03, 16, 120]} />
        <meshStandardMaterial color="#370be8" metalness={0.75} roughness={0.28} />
      </mesh>
    </Spin>

    <Spin speed={0.17} rotation={[0.5, 0, 1.05]}>
      <mesh>
        <torusGeometry args={[2.5, 0.022, 16, 120]} />
        <meshStandardMaterial color="#0092db" metalness={0.7} roughness={0.3} />
      </mesh>
    </Spin>
  </Float>
);

const AboutScene = ({ className = "" }) => (
  <div className={`about-scene ${className}`} aria-hidden="true">
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-5, -3, 3]} intensity={1.9} color="#00c6ff" />
      <pointLight position={[4, -4, 2]} intensity={1.1} color="#370be8" />
      <Suspense fallback={null}>
        <Orb />
        <Sparkles
          count={45}
          scale={6}
          size={2.4}
          speed={0.35}
          opacity={0.6}
          color="#00c6ff"
        />
      </Suspense>
    </Canvas>
  </div>
);

export default AboutScene;
