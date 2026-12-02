import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const AUTO_INTERVAL = 3400; // advance one card every ~3.4s
const DRAG_SPEED = 0.006;
const RESUME_DELAY = 3000; // pause the spin for 3s after a drag or a pick
const SPACING = 2.42; // horizontal distance between neighbouring cards
const DEPTH = 1; // how far side cards fall back
const CARD_H = 2.36;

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

function makeCardTexture(service, index, total) {
  const W = 512;
  const H = 700;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // paper
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // accent header strip
  ctx.fillStyle = service.accent;
  ctx.fillRect(0, 0, W, 16);

  // index
  ctx.fillStyle = service.accent;
  ctx.font = '800 42px "Segoe UI", "Work Sans", sans-serif';
  ctx.textBaseline = "top";
  ctx.fillText(String(index + 1).padStart(2, "0"), 48, 62);
  ctx.fillStyle = "#b9cbe6";
  ctx.font = '700 18px "Segoe UI", "Work Sans", sans-serif';
  ctx.fillText(`/ ${String(total).padStart(2, "0")}`, 108, 78);

  // title
  ctx.fillStyle = "#0b0b0b";
  ctx.font = '800 52px "Segoe UI", "Work Sans", sans-serif';

  const lines = wrapLines(ctx, service.title, W - 96, 3);
  lines.forEach((text, i) => {
    ctx.fillText(text, 48, 136 + i * 60);
  });

  // divider
  const dividerY = 176 + lines.length * 60;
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
  ctx.font = '800 19px "Segoe UI", "Work Sans", sans-serif';
  ctx.fillText(service.tagline.toUpperCase(), 48, dividerY + 34);

  // description
  ctx.fillStyle = "#5b6b86";
  ctx.font = '400 24px "Segoe UI", "Work Sans", sans-serif';
  const descLines = wrapLines(ctx, service.description, W - 96, 4);
  descLines.forEach((text, i) => {
    ctx.fillText(text, 48, dividerY + 78 + i * 34);
  });

  // footer chips
  const chips = service.points.slice(0, 2);
  let chipX = 48;
  const chipY = H - 92;

  chips.forEach((chip) => {
    ctx.font = '700 20px "Segoe UI", "Work Sans", sans-serif';
    const chipW = ctx.measureText(chip).width + 34;

    ctx.fillStyle = "#eef5ff";
    ctx.strokeStyle = "#cfe3ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(chipX, chipY, chipW, 42, 21);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#0072ff";
    ctx.fillText(chip, chipX + 17, chipY + 10);
    chipX += chipW + 12;
  });

  // corner arrow
  ctx.fillStyle = "#0b0b0b";
  ctx.beginPath();
  ctx.arc(W - 74, H - 71, 32, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(W - 88, H - 71);
  ctx.lineTo(W - 62, H - 71);
  ctx.moveTo(W - 72, H - 81);
  ctx.lineTo(W - 62, H - 71);
  ctx.lineTo(W - 72, H - 61);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  return texture;
}

/* ------------------------------------------------------------------ */
/*  one card in the coverflow                                          */
/* ------------------------------------------------------------------ */

function ServiceCard({
  service,
  index,
  total,
  active,
  hovered,
  onHover,
  onSelect,
  movedRef,
  spinRef,
}) {
  const groupRef = useRef();
  const backMat = useRef();
  const faceMat = useRef();

  const baseAngle = panelAngle(index, total);
  const isHot = active || hovered === index;

  const texture = useMemo(
    () => makeCardTexture(service, index, total),
    [service, index, total]
  );

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const node = groupRef.current;
    if (!node) return;

    const relative = wrapPi(baseAngle - spinRef.current.rotation);
    const distance = Math.abs(relative);

    // Hide cards that have travelled to the back of the carousel.
    node.visible = distance < 1.5;

    const x = Math.sin(relative) * SPACING;
    const z = (Math.cos(relative) - 1) * DEPTH;
    const y = -distance * 0.075;

    node.position.set(x, y, z);
    node.rotation.y = -relative * 0.38;

    const scale = 1 - distance * 0.08;
    node.scale.setScalar(
      THREE.MathUtils.damp(node.scale.x, isHot ? scale * 1.05 : scale, 10, dt)
    );

    const light = THREE.MathUtils.clamp((1.5 - distance) / 0.28, 0, 1);

    if (backMat.current) {
      backMat.current.opacity = 0.12 + light * 0.88;
      backMat.current.color.set(isHot ? service.accent : "#0b0b0b");
    }
    if (faceMat.current) faceMat.current.opacity = light;
  });

  const handleClick = (event) => {
    event.stopPropagation();
    if (movedRef.current > 9) return;
    onSelect(index);
  };

  const width = CARD_H * (512 / 700);

  return (
    <group
      ref={groupRef}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover(index);
      }}
      onPointerOut={() => onHover(-1)}
      onClick={handleClick}
    >
      {/* black backing = the neo-brutalist border */}
      <RoundedBox
        args={[width + 0.12, CARD_H + 0.12, 0.14]}
        radius={0.1}
        smoothness={3}
      >
        <meshStandardMaterial
          ref={backMat}
          color="#0b0b0b"
          roughness={0.62}
          transparent
          opacity={1}
        />
      </RoundedBox>

      {/* printed card face */}
      <mesh position={[0, 0, 0.078]}>
        <planeGeometry args={[width, CARD_H]} />
        <meshBasicMaterial
          ref={faceMat}
          map={texture}
          transparent
          opacity={1}
          toneMapped={false}
        />
      </mesh>

      {/* active glow tint */}
      <mesh position={[0, 0, 0.079]}>
        <planeGeometry args={[width, CARD_H]} />
        <meshBasicMaterial
          color={service.accent}
          transparent
          opacity={isHot ? 0.07 : 0}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  set dressing                                                       */
/* ------------------------------------------------------------------ */

function OrbitingBits() {
  const group = useRef();

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += Math.min(delta, 0.05) * 0.18;
  });

  const bits = [
    { pos: [-3.3, 1.5, -1.3], size: 0.2, color: "#00c6ff" },
    { pos: [3.4, -1.0, -1.2], size: 0.15, color: "#370be8" },
    { pos: [2.9, 1.9, -2.2], size: 0.11, color: "#0072ff" },
    { pos: [-3.0, -1.4, -1.8], size: 0.1, color: "#00c6ff" },
  ];

  return (
    <group ref={group}>
      {bits.map((bit, i) => (
        <mesh key={i} position={bit.pos} rotation={[0.4 * i, 0.8 * i, 0.2 * i]}>
          <boxGeometry args={[bit.size, bit.size, bit.size]} />
          <meshStandardMaterial
            color={bit.color}
            metalness={0.4}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

function Floor() {
  return (
    <group position={[0, -1.62, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.35, 2.4, 96]} />
        <meshBasicMaterial
          color="#00c6ff"
          transparent
          opacity={0.34}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 1.63, 96]} />
        <meshBasicMaterial
          color="#370be8"
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.4, 64]} />
        <meshBasicMaterial color="#dcecff" transparent opacity={0.22} />
      </mesh>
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
  const fitRef = useRef();
  const { size, camera } = useThree();
  const step = (Math.PI * 2) / Math.max(services.length, 1);

  // Responsive framing: shrink the whole rig on narrow canvases.
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    camera.position.set(0, 0.1, 6.2);
    camera.fov = aspect < 1.15 ? 50 : 44;
    camera.updateProjectionMatrix();
  }, [size, camera]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const state = spinRef.current;
    const now = performance.now();

    if (!state.dragging && now > state.resumeAt && now > state.nextAutoAt) {
      state.target += step;
      state.nextAutoAt = now + AUTO_INTERVAL;
    }

    state.rotation = THREE.MathUtils.damp(state.rotation, state.target, 6, dt);

    // Keep the page readout in step with whichever card is centred.
    const centered =
      ((Math.round(state.rotation / step) % services.length) +
        services.length) %
      services.length;

    if (centered !== state.centered) {
      state.centered = centered;
      onCentered?.(centered);
    }

    if (fitRef.current) {
      const aspect = size.width / Math.max(size.height, 1);
      const scale = aspect < 1 ? 0.88 : 1;
      fitRef.current.scale.setScalar(
        THREE.MathUtils.damp(fitRef.current.scale.x, scale, 6, dt)
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 6, 6]} intensity={2.1} />
      <pointLight position={[-5, -3, 4]} intensity={1.8} color="#00c6ff" />
      <pointLight position={[5, 4, -3]} intensity={1.3} color="#370be8" />

      <Floor />
      <OrbitingBits />

      <group ref={fitRef}>
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            total={services.length}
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
        count={34}
        scale={8}
        size={1.9}
        speed={0.3}
        opacity={0.4}
        color="#00c6ff"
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
    };

    endRef.current = () => {
      const state = spinRef.current;
      if (!state.dragging) return;

      // Snap to the nearest card so the carousel always rests centred.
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

  // Rotate the chosen card to the centre and hold it there for a beat.
  const handleSelect = (index) => {
    onSelect(index);

    const state = spinRef.current;
    const desired = panelAngle(index, total);
    let delta = wrapPi(desired - state.target);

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
        camera={{ position: [0, 0.1, 6.2], fov: 44 }}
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
        {hovered >= 0 ? services[hovered]?.tagline : "Drag ↔ · click a card"}
      </span>
    </div>
  );
};

export default ServiceScene;
