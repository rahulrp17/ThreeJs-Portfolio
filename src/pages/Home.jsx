import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Loader from "./Components/Loader";
import Island from "../pages/models/Island";
import Sky from "../pages/models/Sky";
import Bird from "../pages/models/Bird";
import Plane from "../pages/models/Plane";
import HomeInfo from "./Components/HomeInfo";
import SoundToggle from "./Components/SoundToggle";
import sakura from "../assets/sakura.mp3";

const Home = () => {
  const audioRef = useRef(null);
  if (!audioRef.current) {
    const audio = new Audio(sakura);
    audio.volume = 0.9;
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;
  }

  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Shared between the island and the plane: true whenever the island is
  // actually turning (drag, inertia or idle spin).
  const spinStateRef = useRef({ spinning: false });

  // pause music when the tab is hidden or the component unmounts
  useEffect(() => {
    const audio = audioRef.current;
    const stop = () => audio.pause();
    document.addEventListener("visibilitychange", stop);
    return () => {
      document.removeEventListener("visibilitychange", stop);
      stop();
    };
  }, []);

  // play/pause runs inside the click handler so browsers that require user
  // activation (Safari) still allow the audio to start
  const toggleMusic = () => {
    const audio = audioRef.current;
    if (audio.paused) {
      const started = audio.play();
      if (started && typeof started.catch === "function") {
        started.catch(() => setIsPlayingMusic(false));
      }
      setIsPlayingMusic(true);
    } else {
      audio.pause();
      setIsPlayingMusic(false);
    }
  };

  const adjustPlaneScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [1.5, 1.5, 1.5];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -4, -4];
    }
    return [screenScale, screenPosition];
  };

  const adjustIslandForScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [0.5, 0.5, 0.5];
      screenPosition = [0, -3.10, -50.4];
    } else {
      screenScale = [1, 1, 1];
      screenPosition = [0, -6.5, -43.4];
    }
    return [screenScale, screenPosition];
  };
  const [islandScale, islandPosition] = adjustIslandForScreenSize();
  const [planeScale, planePosition] = adjustPlaneScreenSize();

  return (
    <div className="w-full h-screen relative ">
      <div className="absolute top-8 left-0 right-0 z-10 flex justify-center items-center m-auto 0 ">
        {currentStage && <HomeInfo currentStage={currentStage} />}
      </div>
      <Canvas
        className={`w-full h-screen bg-transparent ${
          isRotating ? "cursor-grab" : "curser-grabbing"
        }`}
        camera={{ near: 0.1, far: 1000 }}
      >
        <Suspense fallback={<Loader />}>
          <directionalLight position={[2, 7, 1]} intensity={2} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 5, 10]} intensity={2} />
          <spotLight
            position={[0, 50, 10]}
            intensity={2}
            angle={0.15}
            penumbra={1}
          />
          <hemisphereLight
            skyColor="#b1e1ff"
            groundColor="#000000"
            intensity={1}
          />
          <Bird />
          <Sky isRotating={isRotating} spinStateRef={spinStateRef} />
          <Island
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            spinStateRef={spinStateRef}
            screenScale={islandScale}
            position={islandPosition}
            rotation={[0.1, 4.7077, 0]}
            setCurrentStage={setCurrentStage}
            className="relative "
          />
          <Plane
            isRotating={isRotating}
            spinStateRef={spinStateRef}
            rotation={[0, 20.1, 0]}
            scale={planeScale}
            position={planePosition}
          />
        </Suspense>
      </Canvas>
      <div className="sound-toggle-wrap">
        <SoundToggle
          isPlaying={isPlayingMusic}
          onToggle={toggleMusic}
        />
      </div>
    </div>
  );
};

export default Home;
