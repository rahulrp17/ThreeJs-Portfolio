import { useAnimations, useGLTF } from "@react-three/drei";
import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import planeScene from "../../assets/3d/plane.glb";

const Plane = ({ isRotating, spinStateRef, ...props }) => {
  const { scene, animations } = useGLTF(planeScene);
  const ref = useRef();
  const playingRef = useRef(false);
  const { actions } = useAnimations(animations, ref);

  // The plane animates whenever the island is actually turning: a drag, the
  // flick that follows it, or the idle auto-spin.
  useFrame(() => {
    const take = actions["Take 001"];
    if (!take) return;

    const shouldPlay =
      isRotating || Boolean(spinStateRef?.current?.spinning);
    if (shouldPlay === playingRef.current) return;

    playingRef.current = shouldPlay;
    if (shouldPlay) {
      take.play();
    } else {
      take.stop();
    }
  });

  return (
    <mesh ref={ref} {...props}>
      <primitive object={scene} />
    </mesh>
  );
};

export default Plane;
