import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Sparkles, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import aboutModel from "../../assets/images/about.glb";

const MODEL_SIZE = 3.1;
const AUTO_SPEED = 0.36; // radians per second
const DRAG_SPEED = 0.009;
const RESUME_DELAY = 3000; // pause auto-spin for 3s after a drag
const MAX_DRAG_VELOCITY = 2.2;

function ModelLoader() {
  return (
    <Html center>
      <div className="about-loader">
        <span aria-hidden="true" />
        <p>Loading 3D…</p>
      </div>
    </Html>
  );
}

function AboutModel({ dragRef, autoSpin }) {
  const groupRef = useRef();
  const { scene } = useGLTF(aboutModel);

  const { model, scale, offset } = useMemo(() => {
    const cloned = scene.clone(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();

    box.getSize(size);
    box.getCenter(center);

    const maxAxis = Math.max(size.x, size.y, size.z) || 1;
    const nextScale = MODEL_SIZE / maxAxis;

    return {
      model: cloned,
      scale: nextScale,
      offset: center.multiplyScalar(-nextScale),
    };
  }, [scene]);

  useFrame((_, delta) => {
    const state = dragRef.current;
    const dt = Math.min(delta, 0.05);
    const now = performance.now();

    if (autoSpin && !state.dragging && now > state.resumeAt) {
      state.target += AUTO_SPEED * dt;
    }

    if (!state.dragging && Math.abs(state.velocity) > 0.0005) {
      state.target += state.velocity * dt;
      state.velocity *= Math.exp(-3.8 * dt);
    }

    state.rotation = THREE.MathUtils.damp(
      state.rotation,
      state.target,
      7,
      dt
    );

    if (groupRef.current) {
      groupRef.current.rotation.y = state.rotation;
    }
  });

  return (
    <group ref={groupRef}>
      <group scale={scale} position={offset.toArray()}>
        <primitive object={model} />
      </group>
    </group>
  );
}

const AboutScene = ({ className = "" }) => {
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    target: 0,
    rotation: 0,
    velocity: 0,
    resumeAt: 0,
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const state = dragRef.current;
    state.dragging = true;
    state.lastX = event.clientX;
    state.velocity = 0;
    setDragging(true);

    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const state = dragRef.current;
    if (!state.dragging) return;

    const dx = event.clientX - state.lastX;
    state.lastX = event.clientX;

    if (!dx) return;

    // Horizontal-only drag: no vertical tilt or panning.
    state.target += dx * DRAG_SPEED;
    state.velocity = THREE.MathUtils.clamp(
      dx * DRAG_SPEED * 55,
      -MAX_DRAG_VELOCITY,
      MAX_DRAG_VELOCITY
    );
  };

  const endDrag = (event) => {
    const state = dragRef.current;
    if (!state.dragging) return;

    state.dragging = false;
    state.resumeAt = performance.now() + RESUME_DELAY;
    setDragging(false);

    if (event?.pointerId != null) {
      try {
        event.currentTarget.releasePointerCapture?.(event.pointerId);
      } catch {
        // Pointer capture may already be released after a cancel.
      }
    }
  };

  return (
    <div
      className={`about-scene ${className}${dragging ? " is-dragging" : ""}`}
      aria-hidden="true"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} />
        <pointLight position={[-5, -3, 3]} intensity={1.9} color="#00c6ff" />
        <pointLight position={[4, -4, 2]} intensity={1.1} color="#370be8" />

        <Suspense fallback={<ModelLoader />}>
          <AboutModel dragRef={dragRef} autoSpin={!reducedMotion} />
          <Sparkles
            count={32}
            scale={6}
            size={2.2}
            speed={0.3}
            opacity={0.55}
            color="#00c6ff"
          />
        </Suspense>
      </Canvas>

      <span className="about-spin-hint">Drag ↔</span>
    </div>
  );
};

useGLTF.preload(aboutModel);

export default AboutScene;
