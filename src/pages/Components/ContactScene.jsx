import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import Fox from "../models/Fox";
import Loader from "./Loader";
import "./ContactScene.css";

function Platform() {
  return (
    <group position={[0, -1.15, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.25, 1.6, 64]} />
        <meshBasicMaterial color="#00c6ff" transparent opacity={0.32} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.85, 1.9, 64]} />
        <meshBasicMaterial color="#370be8" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

const ContactScene = ({ animation = "idle" }) => (
  <div className="contact-scene" aria-hidden="true">
    <Canvas
      camera={{ position: [0, 0.35, 6.6], fov: 48, near: 0.1, far: 1000 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} />
      <pointLight position={[-5, -3, 3]} intensity={1.8} color="#00c6ff" />
      <pointLight position={[4, -4, 2]} intensity={1.1} color="#370be8" />
      <spotLight
        position={[8, 8, 8]}
        angle={0.4}
        penumbra={1}
        intensity={1.6}
      />

      <Suspense fallback={<Loader />}>
        <Platform />
        <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.55}>
          <Fox
            currentAnimation={animation}
            position={[0.35, -0.1, 0]}
            rotation={[12.629, -0.4, 0]}
            scale={[0.52, 0.52, 0.52]}
          />
        </Float>
        <Sparkles
          count={46}
          scale={7}
          size={2.6}
          speed={0.32}
          opacity={0.55}
          color="#00c6ff"
        />
      </Suspense>
    </Canvas>
  </div>
);

export default ContactScene;
