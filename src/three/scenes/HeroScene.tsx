"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, type Group } from "three";
import { NeuralCore } from "../objects/NeuralCore";
import { ParticleField } from "../objects/ParticleField";
import { bindPointer, palette, pointerState } from "../utils";

type Props = { quality: "high" | "low"; active: boolean; animate: boolean };

/** Pointer-and-scroll driven rig: the camera drifts, the core leans toward the cursor and recedes on scroll. */
function Rig({ animate, quality }: { animate: boolean; quality: "high" | "low" }) {
  const group = useRef<Group>(null);
  const width = useThree((s) => s.viewport.width);
  const start = useRef<number | null>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const hero = MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1.2);
    const k = animate ? 1 - Math.exp(-delta * 2.6) : 1;
    const px = animate ? pointerState.x : 0;
    const py = animate ? pointerState.y : 0;

    // Cinematic entrance: scale and settle in over ~2.4s.
    start.current ??= state.clock.elapsedTime;
    const t = animate ? MathUtils.clamp((state.clock.elapsedTime - start.current) / 2.4, 0, 1) : 1;
    const intro = 1 - Math.pow(1 - t, 4);

    const cam = state.camera;
    cam.position.x = MathUtils.lerp(cam.position.x, px * 0.55, k);
    cam.position.y = MathUtils.lerp(cam.position.y, py * 0.35 - hero * 0.6, k);
    cam.position.z = MathUtils.lerp(cam.position.z, 7 + hero * 2.4 + (1 - intro) * 4, k);
    cam.lookAt(0, -hero * 0.4, 0);

    const offsetX = width > 9 ? width * 0.2 : 0;
    g.position.x = MathUtils.lerp(g.position.x, offsetX, k);
    g.position.y = MathUtils.lerp(g.position.y, width > 9 ? 0.1 : 0.9, k);
    if (animate) g.rotation.y += delta * 0.08;
    g.rotation.x = MathUtils.lerp(g.rotation.x, -py * 0.25 + hero * 0.6, k);
    g.rotation.z = MathUtils.lerp(g.rotation.z, px * 0.12, k);
    g.scale.setScalar((width > 9 ? 1 : 0.78) * (0.6 + intro * 0.4));
  });

  return (
    <group ref={group}>
      <NeuralCore quality={quality} animate={animate} />
    </group>
  );
}

/** Reflection environment built from Lightformers — no HDRI download. */
function StudioLights() {
  return (
    <Environment resolution={128} frames={1}>
      <Lightformer form="rect" intensity={3} color={palette.electric} position={[-4, 2, 3]} scale={[4, 6, 1]} />
      <Lightformer form="rect" intensity={2.4} color={palette.violet} position={[4, -1, 2]} scale={[3, 5, 1]} />
      <Lightformer form="ring" intensity={2.6} color={palette.cyan} position={[0, 3, -4]} scale={3} />
      <Lightformer form="rect" intensity={1.2} color={palette.snow} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[6, 2, 1]} />
    </Environment>
  );
}

export default function HeroScene({ quality, active, animate }: Props) {
  useEffect(bindPointer, []);
  const high = quality === "high";

  return (
    <Canvas
      camera={{ position: [0, 0, 11], fov: 38, near: 0.1, far: 60 }}
      dpr={high ? [1, 1.75] : [1, 1.25]}
      gl={{ antialias: high, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? (animate ? "always" : "demand") : "never"}
      style={{ pointerEvents: "none" }}
    >
      <fog attach="fog" args={[palette.void, 9, 26]} />
      <ambientLight intensity={0.25} />
      <pointLight position={[-4, 3, 4]} intensity={30} color={palette.electric} />
      <pointLight position={[4, -2, 3]} intensity={24} color={palette.violet} />
      {high ? <StudioLights /> : null}
      <Rig animate={animate} quality={quality} />
      <ParticleField count={high ? 3200 : 1100} animate={animate} />
    </Canvas>
  );
}
