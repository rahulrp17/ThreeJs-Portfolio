import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, useCursor, useTexture } from "@react-three/drei";
import * as THREE from "three";
import "./ProjectCarousel.css";

const RADIUS = 5.2;
const CARD_HEIGHT = 2.3;
const CARD_GAP = 0.07; // radians of space between two cards
const AUTO_SPEED = 0.16; // radians per second
const DRAG_SPEED = 0.0055;
const WHEEL_SPEED = 0.0035;
const MAX_VELOCITY = 5;
const RESUME_DELAY = 3000; // auto-spin pauses for 3s after user interaction

const ArrowIcon = ({ direction = "right" }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    style={{ transform: direction === "left" ? "rotate(180deg)" : undefined }}
  >
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
  </svg>
);

const CarouselLoader = () => (
  <Html center>
    <div className="carousel-loader">
      <span aria-hidden="true" />
      <p>Curving the cards…</p>
    </div>
  </Html>
);

function CameraRig() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0.8, 11.4);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return null;
}

function CarouselCard({
  project,
  index,
  step,
  thetaLength,
  geometries,
  isActive,
  onHoverChange,
  onSelect,
  suppressClickRef,
}) {
  const groupRef = useRef();
  const lift = useRef(0);
  const [hovered, setHovered] = useState(false);
  const texture = useTexture(project.image);
  const { gl } = useThree();

  useCursor(hovered, "pointer", "auto");

  useEffect(() => {
    if (!texture || !texture.image) return;

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;

    const desiredAspect = (RADIUS * thetaLength) / CARD_HEIGHT;
    const image = texture.image;
    const imageAspect = image.width / image.height;

    texture.repeat.set(1, 1);
    texture.offset.set(0, 0);

    if (imageAspect > desiredAspect) {
      const repeatX = desiredAspect / imageAspect;
      texture.repeat.set(repeatX, 1);
      texture.offset.x = (1 - repeatX) / 2;
    } else {
      const repeatY = imageAspect / desiredAspect;
      texture.repeat.set(1, repeatY);
      texture.offset.y = (1 - repeatY) / 2;
    }

    texture.needsUpdate = true;
  }, [texture, gl, thetaLength]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = hovered ? 1 : isActive ? 0.42 : 0;
    lift.current = THREE.MathUtils.damp(lift.current, target, 7, dt);

    if (!groupRef.current) return;
    groupRef.current.position.z = lift.current * 0.28;
    const scale = 1 + lift.current * 0.03;
    groupRef.current.scale.setScalar(scale);
  });

  const handleOver = (event) => {
    event.stopPropagation();
    const isTouch =
      event.pointerType === "touch" ||
      event.nativeEvent?.pointerType === "touch";
    if (isTouch) return;
    setHovered(true);
    onHoverChange(true);
  };

  const handleOut = (event) => {
    event.stopPropagation();
    const isTouch =
      event.pointerType === "touch" ||
      event.nativeEvent?.pointerType === "touch";
    if (isTouch) return;
    setHovered(false);
    onHoverChange(false);
  };

  const handleClick = (event) => {
    event.stopPropagation();
    if (suppressClickRef.current) return;
    onSelect(index);
  };

  return (
    <group ref={groupRef} rotation={[0, index * step, 0]}>
      {/* outer hard border */}
      <mesh geometry={geometries.frame}>
        <meshBasicMaterial color="#0b0b0b" side={THREE.DoubleSide} />
      </mesh>

      {/* thin white inner frame */}
      <mesh geometry={geometries.trim}>
        <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
      </mesh>

      {/* curved screenshot */}
      <mesh
        geometry={geometries.card}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <meshStandardMaterial
          map={texture}
          side={THREE.DoubleSide}
          roughness={0.62}
          metalness={0.05}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function CarouselRing({
  projects,
  controls,
  autoSpeed,
  activeIndex,
}) {
  const groupRef = useRef();
  const activeRef = useRef(0);
  const lastActiveAt = useRef(0);
  const {
    targetRef,
    velocityRef,
    draggingRef,
    pausedRef,
    resumeAtRef,
    onActive,
    onHoverChange,
    onSelect,
    suppressClickRef,
  } = controls;

  const count = projects.length;
  const step = (Math.PI * 2) / count;
  const thetaLength = step - CARD_GAP;

  const geometries = useMemo(() => {
    const cardTheta = thetaLength;
    const trimTheta = thetaLength + 0.02;
    const frameTheta = thetaLength + 0.045;

    return {
      card: new THREE.CylinderGeometry(
        RADIUS,
        RADIUS,
        CARD_HEIGHT,
        48,
        1,
        true,
        -cardTheta / 2,
        cardTheta
      ),
      trim: new THREE.CylinderGeometry(
        RADIUS - 0.028,
        RADIUS - 0.028,
        CARD_HEIGHT + 0.06,
        48,
        1,
        true,
        -trimTheta / 2,
        trimTheta
      ),
      frame: new THREE.CylinderGeometry(
        RADIUS - 0.056,
        RADIUS - 0.056,
        CARD_HEIGHT + 0.15,
        32,
        1,
        true,
        -frameTheta / 2,
        frameTheta
      ),
    };
  }, [thetaLength]);

  useEffect(
    () => () => {
      Object.values(geometries).forEach((geometry) => geometry.dispose());
    },
    [geometries]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const now = performance.now();

    if (
      !draggingRef.current &&
      !pausedRef.current &&
      now > resumeAtRef.current
    ) {
      targetRef.current += autoSpeed * dt;
    }

    if (!draggingRef.current && Math.abs(velocityRef.current) > 0.0005) {
      targetRef.current += velocityRef.current * dt;
      velocityRef.current *= Math.exp(-4.2 * dt);
    }

    const group = groupRef.current;
    if (!group) return;

    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      targetRef.current,
      6,
      dt
    );

    const nearest =
      ((Math.round(-group.rotation.y / step) % count) + count) % count;

    if (nearest !== activeRef.current && now - lastActiveAt.current > 110) {
      activeRef.current = nearest;
      lastActiveAt.current = now;
      onActive(nearest);
    }
  });

  return (
    <>
      <ambientLight intensity={1.35} />
      <hemisphereLight args={["#dff1ff", "#0b1220", 1.15]} />
      <directionalLight position={[5, 8, 6]} intensity={2.1} />
      <pointLight
        position={[-7, 4, 4]}
        intensity={90}
        distance={32}
        color="#00c6ff"
      />
      <pointLight
        position={[7, -4, 6]}
        intensity={65}
        distance={32}
        color="#370be8"
      />

      <fog attach="fog" args={["#eaf5ff", 10, 24]} />

      <group ref={groupRef}>
        {projects.map((project, index) => (
          <CarouselCard
            key={project.title}
            project={project}
            index={index}
            step={step}
            thetaLength={thetaLength}
            geometries={geometries}
            isActive={index === activeIndex}
            onHoverChange={onHoverChange}
            onSelect={onSelect}
            suppressClickRef={suppressClickRef}
          />
        ))}
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.36, 0]}>
        <ringGeometry args={[3.55, 3.72, 96]} />
        <meshBasicMaterial
          color="#00c6ff"
          transparent
          opacity={0.32}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.37, 0]}>
        <ringGeometry args={[4.65, 4.72, 96]} />
        <meshBasicMaterial
          color="#370be8"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

const ProjectCarousel = ({ projects }) => {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef(null);
  const targetRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);
  const resumeAtRef = useRef(0);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef(null);
  const dragCleanupRef = useRef(null);

  const count = projects.length;
  const step = (Math.PI * 2) / count;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(
    () => () => {
      dragCleanupRef.current?.();
      if (suppressTimerRef.current) {
        window.clearTimeout(suppressTimerRef.current);
      }
    },
    []
  );

  const goTo = useCallback(
    (index) => {
      const safeIndex = ((index % count) + count) % count;
      const desired = -safeIndex * step;
      const current = targetRef.current;
      const difference = Math.atan2(
        Math.sin(desired - current),
        Math.cos(desired - current)
      );

      targetRef.current = current + difference;
      velocityRef.current = 0;
      resumeAtRef.current = performance.now() + RESUME_DELAY;
      setActive(safeIndex);
    },
    [count, step]
  );

  const handleHoverChange = useCallback((isHovering) => {
    pausedRef.current = isHovering;
  }, []);

  const handleSelect = useCallback(
    (index) => {
      goTo(index);
    },
    [goTo]
  );

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    let lastX = event.clientX;
    let moved = 0;
    draggingRef.current = true;
    setDragging(true);
    velocityRef.current = 0;

    const finish = () => {
      draggingRef.current = false;
      setDragging(false);
      suppressClickRef.current = moved > 6;
      resumeAtRef.current = performance.now() + RESUME_DELAY;

      if (suppressTimerRef.current) {
        window.clearTimeout(suppressTimerRef.current);
      }
      suppressTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 160);

      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      dragCleanupRef.current = null;
    };

    const onMove = (moveEvent) => {
      const dx = moveEvent.clientX - lastX;
      lastX = moveEvent.clientX;
      moved += Math.abs(dx);

      if (dx !== 0) {
        targetRef.current += dx * DRAG_SPEED;
        velocityRef.current = THREE.MathUtils.clamp(
          dx * DRAG_SPEED * 55,
          -MAX_VELOCITY,
          MAX_VELOCITY
        );
        resumeAtRef.current = performance.now() + RESUME_DELAY;
      }
    };

    dragCleanupRef.current = finish;
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const onWheel = (event) => {
      const horizontal =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
      if (!horizontal) return;

      event.preventDefault();
      const delta = event.deltaX || event.deltaY;
      targetRef.current += delta * WHEEL_SPEED;
      velocityRef.current = THREE.MathUtils.clamp(
        delta * WHEEL_SPEED * 16,
        -2.5,
        2.5
      );
      resumeAtRef.current = performance.now() + RESUME_DELAY;
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  const controls = {
    targetRef,
    velocityRef,
    draggingRef,
    pausedRef,
    resumeAtRef,
    onActive: setActive,
    onHoverChange: handleHoverChange,
    onSelect: handleSelect,
    suppressClickRef,
  };

  const activeProject = projects[active] ?? projects[0];
  const primaryHref = activeProject.demo || activeProject.github;

  return (
    <div className="project-carousel">
      <div className="carousel-shell">
        <div
          ref={stageRef}
          className={`carousel-stage${dragging ? " is-dragging" : ""}`}
          role="region"
          aria-label="Interactive 3D project carousel"
          onPointerDown={handlePointerDown}
        >
          <Canvas
            dpr={[1, 1.8]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            camera={{
              position: [0, 0.8, 11.4],
              fov: 40,
              near: 0.1,
              far: 60,
            }}
          >
            <CameraRig />
            <Suspense fallback={<CarouselLoader />}>
              <CarouselRing
                projects={projects}
                controls={controls}
                autoSpeed={reducedMotion ? 0 : AUTO_SPEED}
                activeIndex={active}
              />
            </Suspense>
          </Canvas>

          <span className="carousel-hint" aria-hidden="true">
            Drag · Shift + Scroll
          </span>
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow--prev"
          onClick={() => goTo(active - 1)}
          aria-label="Show previous project"
        >
          <ArrowIcon direction="left" />
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-arrow--next"
          onClick={() => goTo(active + 1)}
          aria-label="Show next project"
        >
          <ArrowIcon />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {activeProject.title}
      </p>

      <div className="carousel-panel">
        <div className="carousel-panel-copy">
          <p className="carousel-kicker">
            {activeProject.category} · {activeProject.year} ·{" "}
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </p>
          <h2>{activeProject.title}</h2>
          <p className="carousel-desc">{activeProject.description}</p>

          <ul className="carousel-tech" aria-label="Tech stack">
            {activeProject.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>

        <div className="carousel-panel-side">
          <div className="carousel-actions">
            <a
              className="carousel-btn carousel-btn--primary"
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project <ArrowIcon />
            </a>
            {activeProject.github && (
              <a
                className="carousel-btn carousel-btn--ghost"
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon /> Source
              </a>
            )}
          </div>

          <p className="carousel-tip">
            Click to pause for 3s · drag or scroll to browse
          </p>
        </div>
      </div>

      <div className="carousel-dots" role="group" aria-label="Choose project">
        {projects.map((project, index) => (
          <button
            key={project.title}
            type="button"
            className={`carousel-dot${index === active ? " is-active" : ""}`}
            onClick={() => goTo(index)}
            aria-label={`Show ${project.title}`}
            aria-current={index === active ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectCarousel;
