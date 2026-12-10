"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color, type ShaderMaterial } from "three";
import { particleFragment, particleVertex } from "../materials/shaders";
import { mulberry32, palette } from "../utils";

type Props = { count: number; animate: boolean; radius?: number; focus?: number };

/** Drifting dust with shader-based bokeh. One draw call. */
export function ParticleField({ count, animate, radius = 14, focus = 7 }: Props) {
  const material = useRef<ShaderMaterial>(null);
  const dpr = useThree((s) => s.viewport.dpr);

  const { positions, scales, seeds } = useMemo(() => {
    const rand = mulberry32(7);
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Flattened shell so the field wraps the camera rather than filling the center.
      const r = radius * (0.25 + Math.pow(rand(), 0.6) * 0.75);
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.55;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 2;
      scales[i] = 0.35 + rand() * rand() * 1.8;
      seeds[i * 3] = rand();
      seeds[i * 3 + 1] = rand();
      seeds[i * 3 + 2] = rand();
    }
    return { positions, scales, seeds };
  }, [count, radius]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uSize: { value: 9 },
      uFocus: { value: focus },
      uColorA: { value: new Color(palette.cyan) },
      uColorB: { value: new Color(palette.snow) },
    }),
    [focus],
  );

  useFrame((_, delta) => {
    if (!material.current) return;
    material.current.uniforms.uPixelRatio.value = dpr;
    if (animate) material.current.uniforms.uTime.value += delta;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={particleVertex}
        fragmentShader={particleFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
