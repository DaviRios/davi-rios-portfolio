"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type SceneProps = {
  /** 0 → hero no topo, 1 → hero fora da tela. Atualizado pelo ScrollTrigger. */
  scrollRef: MutableRefObject<number>;
  /** Ponteiro normalizado (-1..1) em relação à janela. */
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  compact: boolean;
  active: boolean;
  onReady: () => void;
};

const GOLD = new THREE.Color("#d8ad4f");
const GOLD_LIGHT = new THREE.Color("#f5d988");

/** Face da moeda desenhada em canvas: gradiente metálico + monograma em relevo. */
function useCoinTextures() {
  return useMemo(() => {
    const size = 1024;
    const make = (draw: (ctx: CanvasRenderingContext2D) => void) => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (ctx) draw(ctx);
      return canvas;
    };

    const drawLetter = (ctx: CanvasRenderingContext2D, fill: string) => {
      ctx.fillStyle = fill;
      ctx.font = `${size * 0.62}px Georgia, "Times New Roman", serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("D", size / 2, size * 0.53);
    };

    const color = make((ctx) => {
      const gradient = ctx.createRadialGradient(size * 0.38, size * 0.3, size * 0.02, size * 0.5, size * 0.5, size * 0.55);
      gradient.addColorStop(0, "#fff0b0");
      gradient.addColorStop(0.25, "#efd178");
      gradient.addColorStop(0.6, "#bf8e30");
      gradient.addColorStop(0.9, "#6d4a17");
      gradient.addColorStop(1, "#e4bd5d");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      // Anéis concêntricos gravados.
      ctx.strokeStyle = "rgba(60, 38, 8, 0.55)";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.39, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 236, 170, 0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.375, 0, Math.PI * 2);
      ctx.stroke();

      drawLetter(ctx, "#2a1c08");
    });

    const bump = make((ctx) => {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.39, 0, Math.PI * 2);
      ctx.stroke();
      ctx.filter = "blur(6px)";
      drawLetter(ctx, "#fff");
    });

    const map = new THREE.CanvasTexture(color);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const bumpMap = new THREE.CanvasTexture(bump);
    // O cilindro deitado gira o UV da tampa; compensamos para o "D" ficar em pé.
    for (const texture of [map, bumpMap]) {
      texture.center.set(0.5, 0.5);
      texture.rotation = Math.PI / 2;
    }
    return { map, bumpMap };
  }, []);
}

/** PRNG determinístico: mesma poeira a cada montagem, sem Math.random no render. */
function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ambiente procedural (sem download de HDR) para os reflexos metálicos. */
function applyStudioEnvironment(gl: THREE.WebGLRenderer, scene: THREE.Scene) {
  const pmrem = new THREE.PMREMGenerator(gl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
}

function Coin({ scrollRef, pointerRef }: Pick<SceneProps, "scrollRef" | "pointerRef">) {
  const group = useRef<THREE.Group>(null);
  const { map, bumpMap } = useCoinTextures();

  const faceMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 2.2,
        metalness: 0.92,
        roughness: 0.28,
        envMapIntensity: 1.25,
      }),
    [map, bumpMap],
  );
  const edgeMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.22, envMapIntensity: 1.4 }),
    [],
  );

  useFrame((state, delta) => {
    const coin = group.current;
    if (!coin) return;
    const t = state.clock.elapsedTime;
    const scroll = scrollRef.current;
    const pointer = pointerRef.current;

    // Flutuação + olhar para o ponteiro + giro conforme o scroll.
    const targetY = pointer.x * 0.45 + Math.sin(t * 0.6) * 0.18 + scroll * Math.PI * 1.6;
    const targetX = -pointer.y * 0.35 + Math.cos(t * 0.5) * 0.08;
    coin.rotation.y = THREE.MathUtils.damp(coin.rotation.y, targetY, 4, delta);
    coin.rotation.x = THREE.MathUtils.damp(coin.rotation.x, targetX, 4, delta);
    coin.position.y = Math.sin(t * 0.9) * 0.08 + scroll * 0.6;
    const scale = 1 - scroll * 0.25;
    coin.scale.setScalar(THREE.MathUtils.damp(coin.scale.x, scale, 6, delta));
  });

  return (
    <group ref={group}>
      {/* Corpo da moeda: cilindro deitado de frente para a câmera. */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={[edgeMaterial, faceMaterial, faceMaterial]}>
        <cylinderGeometry args={[1.5, 1.5, 0.2, 96, 1]} />
      </mesh>
      {/* Aro externo. */}
      <mesh material={edgeMaterial}>
        <torusGeometry args={[1.5, 0.085, 24, 128]} />
      </mesh>
    </group>
  );
}

function Orbits({ scrollRef }: Pick<SceneProps, "scrollRef">) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: GOLD_LIGHT, metalness: 1, roughness: 0.3, transparent: true, opacity: 0.55 }),
    [],
  );

  useFrame((_, delta) => {
    const boost = 1 + scrollRef.current * 3;
    if (a.current) {
      a.current.rotation.z += delta * 0.18 * boost;
      a.current.rotation.x = 1.15 + Math.sin(a.current.rotation.z) * 0.08;
    }
    if (b.current) {
      b.current.rotation.z -= delta * 0.12 * boost;
      b.current.rotation.y = 0.9;
    }
  });

  return (
    <>
      <mesh ref={a} material={material}>
        <torusGeometry args={[2.05, 0.012, 8, 160]} />
      </mesh>
      <mesh ref={b} material={material}>
        <torusGeometry args={[2.2, 0.008, 8, 160]} />
      </mesh>
    </>
  );
}

/** Poeira dourada em volta da moeda, com profundidade e parallax. */
function Dust({ count, scrollRef, pointerRef }: Pick<SceneProps, "scrollRef" | "pointerRef"> & { count: number }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const random = seededRandom(7);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2 + random() * 3.2;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  const material = useMemo(() => {
    const sprite = document.createElement("canvas");
    sprite.width = 64;
    sprite.height = 64;
    const ctx = sprite.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,240,190,1)");
      gradient.addColorStop(0.35, "rgba(216,173,79,0.7)");
      gradient.addColorStop(1, "rgba(216,173,79,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    return new THREE.PointsMaterial({
      size: 0.07,
      map: new THREE.CanvasTexture(sprite),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
  }, []);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y += delta * (0.04 + scrollRef.current * 0.3);
    p.rotation.x = THREE.MathUtils.damp(p.rotation.x, pointerRef.current.y * 0.15, 2, delta);
    (p.material as THREE.PointsMaterial).opacity = 0.55 + Math.sin(state.clock.elapsedTime * 1.3) * 0.15;
  });

  return <points ref={points} geometry={geometry} material={material} />;
}

function Rig({ pointerRef }: Pick<SceneProps, "pointerRef">) {
  useFrame((state, delta) => {
    const { camera } = state;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerRef.current.x * 0.35, 2.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerRef.current.y * 0.25, 2.5, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ scrollRef, pointerRef, compact, active, onReady }: SceneProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 7], fov: 38 }}
      dpr={compact ? [1, 1.5] : [1, 2]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: !compact, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl, scene }) => {
        applyStudioEnvironment(gl, scene);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        onReady();
      }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff1c4" />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#d8ad4f" />
      <Rig pointerRef={pointerRef} />
      <Coin scrollRef={scrollRef} pointerRef={pointerRef} />
      <Orbits scrollRef={scrollRef} />
      <Dust count={compact ? 220 : 650} scrollRef={scrollRef} pointerRef={pointerRef} />
    </Canvas>
  );
}
