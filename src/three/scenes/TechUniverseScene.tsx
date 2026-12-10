"use client";

import { Html, Line, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group } from "three";
import type { Line2 } from "three-stdlib";
import { coreNode, techGroups } from "@/data/expertise";
import { ParticleField } from "../objects/ParticleField";
import { palette } from "../utils";

type Vec3 = [number, number, number];

type Props = {
  activeId: string | null;
  related: Set<string>;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  quality: "high" | "low";
  animate: boolean;
  running: boolean;
};

/** Lays groups on a tilted ring and fans each group's technologies around its anchor. */
function useLayout() {
  return useMemo(() => {
    const anchors: Record<string, Vec3> = {};
    const nodes: Record<string, Vec3> = {};
    techGroups.forEach((g, gi) => {
      const a = (gi / techGroups.length) * Math.PI * 2 - Math.PI / 2;
      const anchor: Vec3 = [Math.cos(a) * 3.1, Math.sin(gi * 1.7) * 0.7, Math.sin(a) * 3.1];
      anchors[g.id] = anchor;
      g.items.forEach((item, ii) => {
        const b = (ii / g.items.length) * Math.PI * 2 + gi;
        const r = 1.05;
        nodes[item.id] = [anchor[0] + Math.cos(b) * r, anchor[1] + Math.sin(b) * r * 0.9, anchor[2] + Math.sin(b * 1.3) * 0.5];
      });
    });
    const crossLinks: { a: string; b: string }[] = [];
    const seen = new Set<string>();
    techGroups.forEach((g) =>
      g.items.forEach((item) =>
        item.links?.forEach((l) => {
          const key = [item.id, l].sort().join("|");
          if (seen.has(key) || !nodes[l]) return;
          seen.add(key);
          crossLinks.push({ a: item.id, b: l });
        }),
      ),
    );
    return { anchors, nodes, crossLinks };
  }, []);
}

function Spin({ children, paused, animate }: { children: React.ReactNode; paused: boolean; animate: boolean }) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (ref.current && animate && !paused) ref.current.rotation.y += delta * 0.06;
  });
  return <group ref={ref}>{children}</group>;
}

/** Animated dashed connection. Dashes flow while highlighted. */
function Link({ from, to, color, strength }: { from: Vec3; to: Vec3; color: string; strength: number }) {
  const ref = useRef<Line2>(null);
  useFrame((_, delta) => {
    if (ref.current && strength > 0.5) ref.current.material.dashOffset -= delta * 0.6;
  });
  return (
    <Line
      ref={ref}
      points={[from, to]}
      color={color}
      lineWidth={strength > 0.5 ? 1.6 : 0.8}
      transparent
      opacity={0.08 + strength * 0.75}
      dashed={strength > 0.5}
      dashSize={0.12}
      gapSize={0.08}
    />
  );
}

export default function TechUniverseScene({ activeId, related, onHover, onSelect, quality, animate, running }: Props) {
  const { anchors, nodes, crossLinks } = useLayout();
  const center: Vec3 = [0, 0, 0];

  useEffect(() => () => onHover(null), [onHover]);

  const strengthFor = (a: string, b: string) => {
    if (!activeId) return 0.25;
    if (a === activeId || b === activeId) return 1;
    return 0;
  };

  return (
    <Canvas
      camera={{ position: [0, 3.2, 9], fov: 45 }}
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      gl={{ antialias: true, alpha: true }}
      frameloop={running ? "always" : "never"}
    >
      <fog attach="fog" args={[palette.void, 8, 20]} />
      <Spin paused={Boolean(activeId)} animate={animate}>
        {/* Core */}
        <mesh>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshBasicMaterial color={palette.snow} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshBasicMaterial color={palette.electric} transparent opacity={0.12} />
        </mesh>
        <Html center position={[0, -0.75, 0]} style={{ pointerEvents: "none" }} zIndexRange={[10, 0]}>
          <span aria-hidden="true" className="whitespace-nowrap font-mono text-[10px] tracking-[0.25em] text-snow">
            {coreNode.toUpperCase()}
          </span>
        </Html>

        {techGroups.map((g) => {
          const anchor = anchors[g.id];
          const groupActive = activeId ? g.items.some((i) => i.id === activeId) : false;
          return (
            <group key={g.id}>
              <Link from={center} to={anchor} color={g.color} strength={groupActive ? 1 : activeId ? 0.05 : 0.35} />
              <mesh position={anchor}>
                <octahedronGeometry args={[0.16, 0]} />
                <meshBasicMaterial color={g.color} wireframe />
              </mesh>
              <Html center position={[anchor[0], anchor[1] + 0.42, anchor[2]]} style={{ pointerEvents: "none" }} zIndexRange={[10, 0]}>
                <span aria-hidden="true" className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: g.color }}>
                  {g.title}
                </span>
              </Html>

              {g.items.map((item) => {
                const pos = nodes[item.id];
                const isActive = item.id === activeId;
                const isRelated = related.has(item.id);
                const dim = Boolean(activeId) && !isActive && !isRelated;
                return (
                  <group key={item.id}>
                    <Link from={anchor} to={pos} color={g.color} strength={isActive ? 1 : dim ? 0.02 : 0.3} />
                    <mesh
                      position={pos}
                      onPointerOver={(e) => {
                        e.stopPropagation();
                        onHover(item.id);
                        document.body.style.cursor = "pointer";
                      }}
                      onPointerOut={() => {
                        onHover(null);
                        document.body.style.cursor = "";
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(item.id);
                      }}
                      scale={isActive ? 1.8 : isRelated ? 1.3 : 1}
                    >
                      <sphereGeometry args={[0.085, 20, 20]} />
                      <meshBasicMaterial color={dim ? palette.navy : g.color} />
                    </mesh>
                    <Html center position={[pos[0], pos[1] - 0.26, pos[2]]} style={{ pointerEvents: "none" }} zIndexRange={[10, 0]}>
                      <span
                        aria-hidden="true"
                        className="whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] transition-opacity duration-300"
                        style={{
                          opacity: dim ? 0.18 : 1,
                          color: isActive ? palette.void : palette.snow,
                          background: isActive ? g.color : "rgb(7 8 13 / 0.6)",
                        }}
                      >
                        {item.name}
                      </span>
                    </Html>
                  </group>
                );
              })}
            </group>
          );
        })}

        {crossLinks.map(({ a, b }) => (
          <Link key={`${a}-${b}`} from={nodes[a]} to={nodes[b]} color={palette.cyan} strength={activeId ? strengthFor(a, b) : 0.06} />
        ))}
      </Spin>
      <ParticleField count={quality === "high" ? 700 : 300} animate={animate} radius={10} focus={9} />
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={quality === "high"} rotateSpeed={0.5} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.7} />
    </Canvas>
  );
}
