import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import skyScene from "../../assets/3d/sky.glb";
import { useFrame } from "@react-three/fiber";

const Sky = ({ isRotating, spinStateRef }) => {
  const sky = useGLTF(skyScene);
  const skyRef = useRef();

  useFrame((_, delta) => {
    // Rotate left to right while the island is turning: drag, the flick
    // that follows it, or the idle auto-spin.
    const spinning =
      isRotating || Boolean(spinStateRef?.current?.spinning);

    if (spinning && skyRef.current) {
      skyRef.current.rotation.y += 0.25 * delta;
    }
  });

  return (
    <mesh ref={skyRef}>
      <primitive object={sky.scene}  />
    </mesh>
  );
};

export default Sky;
