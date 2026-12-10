"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color, type Mesh, type ShaderMaterial } from "three";
import { coreFragment, coreVertex, synapseFragment, synapseVertex } from "../materials/shaders";
import { mulberry32, palette } from "../utils";

type Props = { quality: "high" | "low"; animate: boolean };

/** Builds a jittered Fibonacci sphere of neurons and links each to its nearest neighbours. */
function useNetwork(nodeCount: number, k: number) {
  return useMemo(() => {
    const rand = mulberry32(42);
    const nodes: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const radius = 1.75 + rand() * 0.75;
      nodes.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
    }

    const segs: number[] = [];
    const progress: number[] = [];
    const offsets: number[] = [];
    const seen = new Set<string>();
    nodes.forEach((a, i) => {
      const nearest = nodes
        .map((b, j) => ({ j, d: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 }))
        .filter((n) => n.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, k);
      for (const { j } of nearest) {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const b = nodes[j];
        segs.push(...a, ...b);
        progress.push(0, 1);
        const o = rand();
        offsets.push(o, o);
      }
    });

    return {
      nodePositions: new Float32Array(nodes.flat()),
      segPositions: new Float32Array(segs),
      segProgress: new Float32Array(progress),
      segOffsets: new Float32Array(offsets),
    };
  }, [nodeCount, k]);
}

export function NeuralCore({ quality, animate }: Props) {
  const coreMat = useRef<ShaderMaterial>(null);
  const synMat = useRef<ShaderMaterial>(null);
  const shell = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  const net = useNetwork(quality === "high" ? 150 : 80, 3);

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new Color(palette.electric) },
      uColorB: { value: new Color(palette.violet) },
      uColorC: { value: new Color(palette.cyan) },
    }),
    [],
  );
  const synUniforms = useMemo(
    () => ({ uTime: { value: 0 }, uColor: { value: new Color(palette.cyan) }, uBase: { value: 0.08 } }),
    [],
  );

  useFrame((_, delta) => {
    if (!animate) return;
    if (coreMat.current) coreMat.current.uniforms.uTime.value += delta;
    if (synMat.current) synMat.current.uniforms.uTime.value += delta;
    if (shell.current) {
      shell.current.rotation.x += delta * 0.11;
      shell.current.rotation.y -= delta * 0.16;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.2;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.14;
  });

  return (
    <group>
      {/* Energy core */}
      <mesh>
        <icosahedronGeometry args={[0.78, quality === "high" ? 24 : 12]} />
        <shaderMaterial
          ref={coreMat}
          vertexShader={coreVertex}
          fragmentShader={coreFragment}
          uniforms={coreUniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>

      {/* Crystal shell — real refraction on capable GPUs, faceted metal otherwise */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.2, 0]} />
        {quality === "high" ? (
          <meshPhysicalMaterial
            color={palette.snow}
            transmission={1}
            thickness={1.1}
            roughness={0.06}
            ior={1.45}
            clearcoat={1}
            iridescence={0.6}
            iridescenceIOR={1.3}
            envMapIntensity={1.4}
            flatShading
          />
        ) : (
          <meshStandardMaterial color={palette.navy} metalness={0.9} roughness={0.25} flatShading transparent opacity={0.55} />
        )}
      </mesh>
      {/* Orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.75, 0.004, 8, 200]} />
        <meshBasicMaterial color={palette.electric} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0.4]}>
        <torusGeometry args={[2.05, 0.003, 8, 200]} />
        <meshBasicMaterial color={palette.violet} transparent opacity={0.45} />
      </mesh>

      {/* Neural network */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.segPositions, 3]} />
          <bufferAttribute attach="attributes-aProgress" args={[net.segProgress, 1]} />
          <bufferAttribute attach="attributes-aOffset" args={[net.segOffsets, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={synMat}
          vertexShader={synapseVertex}
          fragmentShader={synapseFragment}
          uniforms={synUniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={palette.snow} size={0.035} sizeAttenuation transparent opacity={0.9} depthWrite={false} />
      </points>
    </group>
  );
}
