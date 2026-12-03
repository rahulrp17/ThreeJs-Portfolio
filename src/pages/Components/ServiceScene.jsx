import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  RoundedBox,
  Sparkles,
  ContactShadows,
  Float,
} from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  tuning                                                             */
/* ------------------------------------------------------------------ */

const AUTO_INTERVAL = 3600; // advance one card every ~3.6s
const DRAG_SPEED = 0.0072; // radians of ring rotation per dragged pixel
const RESUME_DELAY = 3000; // pause the ring for 3s after a drag or a pick

const RADIUS = 3.05; // how far the cards sit from the ring centre
const CARD_H = 2.3;
const CARD_W = CARD_H * (512 / 700);
const CARD_D = 0.16; // card thickness — this is what sells the 3D
const FRAME = 0.07; // black border around the printed face

const FOV = 44;
const HALF_FOV = THREE.MathUtils.degToRad(FOV / 2);

const panelAngle = (index, total) => (index / total) * Math.PI * 2;

const wrapPi = (value) => {
  let out = value % (Math.PI * 2);
  if (out > Math.PI) out -= Math.PI * 2;
  if (out < -Math.PI) out += Math.PI * 2;
  return out;
};

/* ------------------------------------------------------------------ */
/*  card artwork — drawn once per service and kept on the GPU          */
/* ------------------------------------------------------------------ */

const FONT = '"Segoe UI", "Work Sans", system-ui, sans-serif';

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = text.split(" ");
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });

  if (line) lines.push(line);
  return lines.slice(0, maxLines);
}

function makeFaceTexture(service, index, total) {
  const W = 512;
  const H = 700;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // paper
  const paper = ctx.createLinearGradient(0, 0, 0, H);
  paper.addColorStop(0, "#ffffff");
  paper.addColorStop(1, "#f1f7ff");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  // oversized ghost number in the background
  ctx.fillStyle = service.accent;
  ctx.globalAlpha = 0.07;
  ctx.font = `800 300px ${FONT}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(String(index + 1).padStart(2, "0"), W - 250, H - 120);
  ctx.globalAlpha = 1;

  // accent header strip
  ctx.fillStyle = service.accent;
  ctx.fillRect(0, 0, W, 18);

  // index
  ctx.textBaseline = "top";
  ctx.fillStyle = service.accent;
  ctx.font = `800 44px ${FONT}`;
  ctx.fillText(String(index + 1).padStart(2, "0"), 48, 58);

  ctx.fillStyle = "#b9cbe6";
  ctx.font = `700 18px ${FONT}`;
  ctx.fillText(`/ ${String(total).padStart(2, "0")}`, 110, 76);

  // title
  ctx.fillStyle = "#0b0b0b";
  ctx.font = `800 52px ${FONT}`;
  const lines = wrapLines(ctx, service.title, W - 96, 3);
  lines.forEach((text, i) => {
    ctx.fillText(text, 48, 132 + i * 60);
  });

  // divider
  const dividerY = 174 + lines.length * 60;
  ctx.strokeStyle = "#dbe7fb";
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 9]);
  ctx.beginPath();
  ctx.moveTo(48, dividerY);
  ctx.lineTo(W - 48, dividerY);
  ctx.stroke();
  ctx.setLineDash([]);

  // tagline
  ctx.fillStyle = "#0072ff";
  ctx.font = `800 19px ${FONT}`;
  ctx.fillText(service.tagline.toUpperCase(), 48, dividerY + 32);

  // description
  ctx.fillStyle = "#5b6b86";
  ctx.font = `400 24px ${FONT}`;
  const descLines = wrapLines(ctx, service.description, W - 96, 3);
  descLines.forEach((text, i) => {
    ctx.fillText(text, 48, dividerY + 76 + i * 34);
  });

  // footer chips
  const chips = service.points.slice(0, 2);
  let chipX = 48;
  const chipY = H - 96;

  chips.forEach((chip) => {
    ctx.font = `700 19px ${FONT}`;
    const chipW = Math.min(ctx.measureText(chip).width + 32, 300);

    ctx.fillStyle = "#eef5ff";
    ctx.strokeStyle = "#cfe3ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(chipX, chipY, chipW, 40, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#0072ff";
    ctx.fillText(chip, chipX + 16, chipY + 9, chipW - 26);
    chipX += chipW + 12;
  });

  // corner arrow button
  ctx.fillStyle = "#0b0b0b";
  ctx.beginPath();
  ctx.arc(W - 72, H - 76, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(W - 85, H - 76);
  ctx.lineTo(W - 60, H - 76);
  ctx.moveTo(W - 70, H - 86);
  ctx.lineTo(W - 60, H - 76);
  ctx.lineTo(W - 70, H - 66);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function makeBackTexture(service, index) {
  const W = 512;
  const H = 700;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0b0b0b");
  bg.addColorStop(0.55, "#111d33");
  bg.addColorStop(1, "#0b1220");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // accent glow blob
  const glow = ctx.createRadialGradient(W * 0.82, H * 0.2, 8, W * 0.82, H * 0.2, 340);
  glow.addColorStop(0, service.accent);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;

  // accent spine
  ctx.fillStyle = service.accent;
  ctx.fillRect(0, 0, 14, H);

  // big index
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 150px ${FONT}`;
  ctx.textBaseline = "top";
  ctx.fillText(String(index + 1).padStart(2, "0"), 52, H - 300);

  ctx.fillStyle = service.accent;
  ctx.font = `800 20px ${FONT}`;
  ctx.fillText("SERVICE", 56, H - 336);

  // stacked rules
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    const y = 120 + i * 16;
    ctx.beginPath();
    ctx.moveTo(360, y);
    ctx.lineTo(W - 48, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/* ------------------------------------------------------------------ */
/*  one card standing on the ring                                      */
/* ------------------------------------------------------------------ */

function ServiceCard({
  service,
  index,
  total,
  step,
  active,
  hovered,
  onHover,
  onSelect,
  movedRef,
  spinRef,
}) {
  const outer = useRef();
  const inner = useRef();
  const faceMat = useRef();
  const backMat = useRef();
  const bodyMat = useRef();

  const angle = panelAngle(index, total);

  const face = useMemo(
    () => makeFaceTexture(service, index, total),
    [service, index, total]
  );
  const back = useMemo(() => makeBackTexture(service, index), [service, index]);

  useEffect(
    () => () => {
      face.dispose();
      back.dispose();
    },
    [face, back]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const node = outer.current;
    const body = inner.current;
    if (!node || !body) return;

    const relative = wrapPi(angle - spinRef.current.rotation);
    const distance = Math.abs(relative);

    node.visible = distance < 1.62;

    // Hover lift, only meaningful for cards that face the viewer.
    const isFront = distance < step * 0.5;
    const isHovered = hovered === index && distance < 0.9;
    const lift = isHovered ? 0.14 : isFront ? 0.05 : 0;
    const target = isHovered ? 1.07 : 1;

    body.position.y = THREE.MathUtils.damp(body.position.y, lift, 8, dt);
    body.position.z = THREE.MathUtils.damp(
      body.position.z,
      isHovered ? 0.16 : 0,
      8,
      dt
    );
    body.scale.setScalar(
      THREE.MathUtils.damp(body.scale.x, target, 8, dt)
    );
    body.rotation.y = THREE.MathUtils.damp(
      body.rotation.y,
      isHovered ? relative * 0.22 : 0,
      7,
      dt
    );

    // Age the card as it swings away from the viewer.
    const fade = THREE.MathUtils.clamp((0.95 - distance) / 0.55, 0, 1);
    const light = 0.32 + fade * 0.68;

    if (faceMat.current) faceMat.current.opacity = light;
    if (backMat.current) backMat.current.opacity = light;
    if (bodyMat.current) {
      bodyMat.current.opacity = 0.35 + fade * 0.65;
      bodyMat.current.color.set(isFront ? service.accent : "#0b0b0b");
    }
  });

  const handleClick = (event) => {
    event.stopPropagation();
    if (movedRef.current > 9) return; // that was a drag, not a tap

    // The ring group is rotated by +rotation, so a card's world angle is
    // angle + rotation. Zero is the card facing the camera.
    const relative = Math.abs(wrapPi(angle + spinRef.current.rotation));
    // Cards up to the far sides of the ring are clickable; only the ones
    // hidden round the back are ignored.
    if (relative > 2.5) return;
    onSelect(index);
  };

  const width = CARD_W + FRAME * 2;
  const height = CARD_H + FRAME * 2;

  return (
    <group
      ref={outer}
      position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}
      rotation={[0, angle, 0]}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover(index);
      }}
      onPointerOut={() => onHover(-1)}
      onClick={handleClick}
    >
      {/* the physical slab: black frame, real thickness */}
      <RoundedBox
        args={[width, height, CARD_D]}
        radius={0.06}
        smoothness={4}
        position={[0, 0, -CARD_D / 2]}
      >
        <meshStandardMaterial
          ref={bodyMat}
          color="#0b0b0b"
          roughness={0.5}
          metalness={0.18}
          transparent
          opacity={1}
        />
      </RoundedBox>

      {/* printed face */}
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={[CARD_W, CARD_H]} />
        <meshStandardMaterial
          ref={faceMat}
          map={face}
          roughness={0.72}
          metalness={0.04}
          transparent
          opacity={1}
          toneMapped={false}
        />
      </mesh>

      {/* printed back, visible from behind */}
      <mesh position={[0, 0, -CARD_D - 0.002]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[CARD_W, CARD_H]} />
        <meshStandardMaterial
          ref={backMat}
          map={back}
          roughness={0.6}
          metalness={0.2}
          transparent
          opacity={1}
          toneMapped={false}
        />
      </mesh>

      {/* active rim light */}
      <mesh position={[0, 0, -CARD_D - 0.02]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          color={service.accent}
          transparent
          opacity={active ? 0.5 : 0}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  stage: pedestal, rings, floating props                             */
/* ------------------------------------------------------------------ */

function Pedestal() {
  return (
    <group position={[0, -1.42, 0]}>
      {/* top disc */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[3.62, 3.62, 0.16, 96]} />
        <meshStandardMaterial color="#0b0b0b" roughness={0.55} metalness={0.3} />
      </mesh>

      {/* inset top face */}
      <mesh position={[0, 0.165, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.46, 96]} />
        <meshStandardMaterial color="#eaf3ff" roughness={0.42} metalness={0.1} />
      </mesh>

      {/* accent rim */}
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.44, 3.6, 96]} />
        <meshBasicMaterial color="#00c6ff" transparent opacity={0.85} />
      </mesh>

      {/* skirt */}
      <mesh position={[0, -0.16, 0]}>
        <cylinderGeometry args={[3.62, 3.24, 0.32, 96, 1, true]} />
        <meshStandardMaterial
          color="#111d33"
          roughness={0.8}
          metalness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function RingTrack() {
  const inner = useRef();
  const outer = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (inner.current) inner.current.rotation.z += dt * 0.22;
    if (outer.current) outer.current.rotation.z -= dt * 0.14;
  });

  return (
    <group position={[0, -1.24, 0]}>
      <group ref={outer}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.72, 3.8, 96, 1, 0, Math.PI * 1.42]} />
          <meshBasicMaterial
            color="#370be8"
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <group ref={inner}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.9, 3.96, 96, 1, 0, Math.PI]} />
          <meshBasicMaterial
            color="#00c6ff"
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* card footprints */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[Math.sin((i / 4) * Math.PI * 2) * 3.05, 0.02, Math.cos((i / 4) * Math.PI * 2) * 3.05]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.62, 0.68, 48]} />
          <meshBasicMaterial color="#0072ff" transparent opacity={0.22} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingProps() {
  const group = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current) group.current.rotation.y += dt * 0.12;
  });

  const bits = [
    { a: 0.6, r: 4.5, y: 1.15, size: 0.22, color: "#00c6ff" },
    { a: 2.4, r: 4.2, y: -0.5, size: 0.16, color: "#370be8" },
    { a: 4.1, r: 4.7, y: 0.75, size: 0.13, color: "#0072ff" },
    { a: 5.3, r: 4.35, y: -0.95, size: 0.18, color: "#00c6ff" },
    { a: 3.2, r: 4.9, y: 1.5, size: 0.1, color: "#ffffff" },
  ];

  return (
    <group ref={group}>
      {bits.map((bit, i) => (
        <Float
          key={i}
          speed={1.4 + i * 0.2}
          rotationIntensity={1.2}
          floatIntensity={0.9}
        >
          <mesh
            position={[
              Math.sin(bit.a) * bit.r,
              bit.y,
              Math.cos(bit.a) * bit.r,
            ]}
            rotation={[0.5 * i, 0.8 * i, 0.3 * i]}
          >
            <RoundedBox args={[bit.size, bit.size, bit.size]} radius={0.03}>
              <meshStandardMaterial
                color={bit.color}
                metalness={0.55}
                roughness={0.25}
              />
            </RoundedBox>
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  scene                                                              */
/* ------------------------------------------------------------------ */

function Scene({
  services,
  active,
  onSelect,
  onCentered,
  onHover,
  hovered,
  spinRef,
  movedRef,
}) {
  const ringRef = useRef();
  const { size, camera } = useThree();
  const step = (Math.PI * 2) / Math.max(services.length, 1);

  useEffect(() => {
    camera.fov = FOV;
    camera.updateProjectionMatrix();
  }, [camera]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const state = spinRef.current;
    const now = performance.now();

    if (!state.dragging && now > state.resumeAt && now > state.nextAutoAt) {
      // Auto-advance right to left: step the ring backwards so the
      // front card exits to the left and the next one enters from the right.
      state.target -= step;
      state.nextAutoAt = now + AUTO_INTERVAL;
    }

    state.rotation = THREE.MathUtils.damp(state.rotation, state.target, 5.5, dt);

    if (ringRef.current) {
      ringRef.current.rotation.y = state.rotation;
      ringRef.current.position.y = Math.sin(now / 1900) * 0.028;
    }

    // Frame the ring by aspect: narrow screens get one big card, wide
    // screens get the whole arc with neighbours peeking in.
    const aspect = size.width / Math.max(size.height, 1);
    const spread = aspect > 1.5 ? 3.25 : aspect > 1.05 ? 2.6 : 1.95;
    const byWidth = (CARD_W * spread) / (2 * Math.tan(HALF_FOV) * aspect);
    const byHeight = (CARD_H * 1.55) / (2 * Math.tan(HALF_FOV));
    const distance = Math.max(byWidth, byHeight, 2.4);

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      RADIUS + distance,
      4,
      dt
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      distance * 0.14 + 0.28,
      4,
      dt
    );
    camera.lookAt(0, -0.02, 0);

    // The ring group is rotated by +rotation, so the card at world angle
    // zero is the one sitting at local angle -rotation.
    const centered =
      ((Math.round(-state.rotation / step) % services.length) +
        services.length) %
      services.length;

    if (centered !== state.centered) {
      state.centered = centered;
      onCentered?.(centered);
    }
  });

  return (
    <>
      <ambientLight intensity={0.62} />
      <hemisphereLight args={["#ffffff", "#cfe3ff", 0.85]} />
      <directionalLight position={[5, 8, 7]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-6, 3, 4]} intensity={0.9} color="#00c6ff" />
      <pointLight position={[-4.5, 2.2, -3.5]} intensity={2.4} color="#370be8" />
      <pointLight position={[4, -1.5, 3]} intensity={1.4} color="#00c6ff" />
      <spotLight
        position={[0, 6.5, 3.5]}
        angle={0.55}
        penumbra={1}
        intensity={2.6}
        color="#ffffff"
      />

      <Pedestal />
      {/* <RingTrack /> */}
      <FloatingProps />

      <ContactShadows
        position={[0, -1.245, 0]}
        scale={8.4}
        far={3.4}
        blur={2.6}
        opacity={0.42}
        resolution={512}
        color="#06122b"
      />

      <group ref={ringRef}>
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            total={services.length}
            step={step}
            active={active === index}
            hovered={hovered}
            onHover={onHover}
            onSelect={onSelect}
            movedRef={movedRef}
            spinRef={spinRef}
          />
        ))}
      </group>

      <Sparkles
        count={30}
        scale={[9, 5, 9]}
        size={2.2}
        speed={0.25}
        opacity={0.35}
        color="#7fd4ff"
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  public component                                                   */
/* ------------------------------------------------------------------ */

const ServiceScene = ({
  services = [],
  active = -1,
  onSelect = () => {},
  onActiveChange = () => {},
}) => {
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(-1);
  const movedRef = useRef(0);
  const spinRef = useRef({
    dragging: false,
    lastX: 0,
    lastXAt: 0,
    target: 0,
    rotation: 0,
    resumeAt: 0,
    nextAutoAt: performance.now() + AUTO_INTERVAL,
    centered: 0,
  });

  const stepRef = useRef((Math.PI * 2) / Math.max(services.length, 1));
  useEffect(() => {
    stepRef.current = (Math.PI * 2) / Math.max(services.length, 1);
  }, [services.length]);

  // Stable drag listeners.
  const moveRef = useRef(() => {});
  const endRef = useRef(() => {});

  useEffect(() => {
    moveRef.current = (event) => {
      const state = spinRef.current;
      if (!state.dragging) return;

      const dx = event.clientX - state.lastX;
      state.lastX = event.clientX;
      movedRef.current += Math.abs(dx);

      if (!dx) return;

      // Horizontal only — vertical gestures stay with the page.
      state.target += dx * DRAG_SPEED;
      state.lastXAt = performance.now();
    };

    endRef.current = () => {
      const state = spinRef.current;
      if (!state.dragging) return;

      // Snap to the nearest card so the ring always rests centred.
      const step = stepRef.current;
      state.target = Math.round(state.target / step) * step;
      state.dragging = false;
      state.resumeAt = performance.now() + RESUME_DELAY;
      state.nextAutoAt = performance.now() + AUTO_INTERVAL;
      setDragging(false);
    };
  }, []);

  useEffect(() => {
    const onMove = (event) => moveRef.current(event);
    const onUp = () => endRef.current();
    const onBlur = () => endRef.current();

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const state = spinRef.current;
    state.dragging = true;
    state.lastX = event.clientX;
    movedRef.current = 0;
    setDragging(true);
  };

  const total = services.length;

  // Bring the chosen card round to the front of the ring.
  const handleSelect = (index) => {
    onSelect(index);

    const state = spinRef.current;
    // Ring group rotation of -angle puts that card at world angle zero.
    const desired = -panelAngle(index, total);
    const delta = wrapPi(desired - state.target);

    state.target += delta;
    state.resumeAt = performance.now() + RESUME_DELAY;
    state.nextAutoAt = performance.now() + AUTO_INTERVAL;
  };

  return (
    <div
      className={`sv-scene${dragging ? " is-dragging" : ""}${
        hovered >= 0 && !dragging ? " is-hovering" : ""
      }`}
      onPointerDown={handlePointerDown}
    >
      <Canvas
        camera={{ position: [0, 1.15, 7.6], fov: FOV }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene
          services={services}
          active={active}
          onSelect={handleSelect}
          onCentered={onActiveChange}
          onHover={setHovered}
          hovered={hovered}
          spinRef={spinRef}
          movedRef={movedRef}
        />
      </Canvas>

      <span className="svc-scene-hint">
        {hovered >= 0 ? services[hovered]?.tagline : "Drag to spin · click a card"}
      </span>
    </div>
  );
};

export default ServiceScene;
