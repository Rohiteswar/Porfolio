"use client";

/**
 * The memory-scape, v2 — a holographic HUD world that matches the site's
 * carbon + volt design language. An infinite grid floor runs the length of
 * the corridor; each chapter sits on a glowing platform ring.
 *
 *   z = 0      The Spark          — one glowing seed in sparse dust
 *   z = -16    Choosing Robots    — machined wireframe ring + orbiting parts
 *   z = -32    Electronic City    — a circuit-board grid with rising towers
 *   z = -48    The Pivot          — a vortex; the camera path bends here
 *   z = -64    Computer Science   — an ordered lattice of instanced cubes
 *   z = -80    Founder Mode       — a launch beacon + four shipped projects
 *   z = -96    Crossing an Ocean  — a breathing field of wave particles
 *   z = -112   Now                — a pulsing blockchain/AI node graph
 *
 * Everything is procedural: primitives, points, lines. No assets.
 */

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Grid, Line, PointMaterial, Points } from "@react-three/drei";

const VOLT = "#c8f169";
const ICE = "#6fe0d8";
const VOID = "#050607";
const SPACING = 16;
const SCENES = 8;
const PATH = SPACING * (SCENES - 1); // camera travel distance
const PIVOT_P = 3 / (SCENES - 1); // The Pivot's position in scroll space
const FLOOR_Y = -3;

/* ── deterministic pseudo-random, so every visit renders the same world ── */
function mulberry32(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let x = t;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function scatter(
  n: number,
  sx: number,
  sy: number,
  sz: number,
  seed: number
): Float32Array {
  const rand = mulberry32(seed);
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = (rand() - 0.5) * sx;
    arr[i * 3 + 1] = (rand() - 0.5) * sy;
    arr[i * 3 + 2] = (rand() - 0.5) * sz;
  }
  return arr;
}

/* ── camera rig: damped scroll progress + a bend at The Pivot ──────────── */
function Rig({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const smoothed = useRef(0);

  useFrame((state, delta) => {
    smoothed.current = THREE.MathUtils.damp(
      smoothed.current,
      progressRef.current,
      2.6,
      delta
    );
    const p = smoothed.current;
    const z = 8 - PATH * p;
    // the path literally changes vector at The Pivot
    const bend = Math.exp(-Math.pow(p - PIVOT_P, 2) / 0.0045) * 2.1;
    const x = Math.sin(p * Math.PI * 2) * 0.7 + bend + state.pointer.x * 0.45;
    const y = Math.cos(p * Math.PI * 1.5) * 0.4 + state.pointer.y * 0.3;

    state.camera.position.set(x, y, z);
    state.camera.lookAt(x * 0.55, y * 0.55, z - 12);
  });

  return null;
}

/* ── infinite holographic floor — the HUD signature ────────────────────── */
function Floor() {
  return (
    <Grid
      position={[0, FLOOR_Y, -PATH / 2]}
      args={[10, 10]}
      infiniteGrid
      cellSize={1}
      cellThickness={0.5}
      cellColor="#141a12"
      sectionSize={5}
      sectionThickness={1}
      sectionColor="#2b3c1c"
      fadeDistance={38}
      fadeStrength={1.6}
    />
  );
}

/* ── glowing platform ring beneath a chapter ───────────────────────────── */
function Platform({
  position,
  radius = 2.6,
}: {
  position: [number, number, number];
  radius?: number;
}) {
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ring.current) return;
    const k = 1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.02;
    ring.current.scale.setScalar(k);
    ring.current.rotation.z += 0.0009;
  });

  return (
    <group position={[position[0], FLOOR_Y + 0.05, position[2]]}>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.02, 8, 96]} />
        <meshBasicMaterial color={VOLT} transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.4, 0.012, 6, 64]} />
        <meshBasicMaterial color={ICE} transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

/* ── ambient dust running the full corridor ────────────────────────────── */
function Dust() {
  const positions = useMemo(() => {
    const rand = mulberry32(2049);
    const n = 1200;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (rand() - 0.5) * 24;
      arr[i * 3 + 1] = (rand() - 0.5) * 15;
      arr[i * 3 + 2] = 14 - rand() * (PATH + 34);
    }
    return arr;
  }, []);

  return (
    <Points positions={positions} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#9fb8ae"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.35}
      />
    </Points>
  );
}

/* ── 1 · The Spark ─────────────────────────────────────────────────────── */
function Spark({ position }: { position: [number, number, number] }) {
  const core = useRef<THREE.Mesh>(null);
  const halo = useMemo(() => scatter(160, 6, 4.5, 6, 11), []);

  useFrame((state, delta) => {
    if (!core.current) return;
    core.current.rotation.x += delta * 0.22;
    core.current.rotation.y += delta * 0.31;
    core.current.scale.setScalar(
      1 + Math.sin(state.clock.elapsedTime * 1.7) * 0.09
    );
  });

  return (
    <group position={position}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.52, 1]} />
        <meshBasicMaterial color={VOLT} wireframe />
      </mesh>
      <Points positions={halo} frustumCulled={false}>
        <PointMaterial
          transparent
          color={VOLT}
          size={0.05}
          sizeAttenuation
          depthWrite={false}
          opacity={0.75}
        />
      </Points>
    </group>
  );
}

/* ── 2 · Choosing Robots ───────────────────────────────────────────────── */
function Robots({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12;
    if (orbit.current) orbit.current.rotation.z += delta * 0.4;
  });

  return (
    <group ref={group} position={position}>
      {/* segmented torus reads as a machined ring / gear */}
      <mesh rotation={[Math.PI / 2.4, 0, 0.4]}>
        <torusGeometry args={[1.9, 0.5, 6, 18]} />
        <meshBasicMaterial color={ICE} wireframe transparent opacity={0.4} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.45, 0]} />
        <meshBasicMaterial color={VOLT} wireframe />
      </mesh>
      <group ref={orbit}>
        {[0, 1, 2, 3].map((i) => {
          const a = (i * Math.PI) / 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.7, Math.sin(a) * 2.7, 0]}>
              <boxGeometry args={[0.24, 0.24, 0.24]} />
              <meshBasicMaterial
                color={i % 2 ? VOLT : ICE}
                wireframe
                transparent
                opacity={0.9}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ── 3 · Electronic City ───────────────────────────────────────────────── */
function CircuitCity({ position }: { position: [number, number, number] }) {
  const grid = useMemo(() => {
    const cols = 13;
    const rows = 9;
    const arr = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let cx = 0; cx < cols; cx++) {
      for (let cz = 0; cz < rows; cz++) {
        arr[i++] = (cx - (cols - 1) / 2) * 0.7;
        arr[i++] = 0;
        arr[i++] = (cz - (rows - 1) / 2) * 0.7;
      }
    }
    return arr;
  }, []);

  /** Manhattan-routed "circuit traces" across the board. */
  const traces = useMemo(() => {
    const rand = mulberry32(303);
    const lines: [number, number, number][][] = [];
    for (let t = 0; t < 8; t++) {
      let x = Math.round((rand() - 0.5) * 8) * 0.7;
      let z = Math.round((rand() - 0.5) * 6) * 0.7;
      const pts: [number, number, number][] = [[x, 0.01, z]];
      for (let s = 0; s < 4; s++) {
        if (rand() > 0.5)
          x += (rand() > 0.5 ? 1 : -1) * 0.7 * (1 + Math.floor(rand() * 3));
        else z += (rand() > 0.5 ? 1 : -1) * 0.7 * (1 + Math.floor(rand() * 2));
        pts.push([x, 0.01, z]);
      }
      lines.push(pts);
    }
    return lines;
  }, []);

  /** A few rising wireframe towers — it is a city, after all. */
  const towers = useMemo(() => {
    const rand = mulberry32(77);
    return Array.from({ length: 6 }, () => ({
      x: (rand() - 0.5) * 6,
      z: (rand() - 0.5) * 4,
      h: 0.6 + rand() * 1.6,
    }));
  }, []);

  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
  });

  return (
    <group ref={group} position={position} rotation={[0.42, 0, 0]}>
      <Points positions={grid} frustumCulled={false}>
        <PointMaterial
          transparent
          color={ICE}
          size={0.055}
          sizeAttenuation
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
      {traces.map((pts, i) => (
        <Line
          key={i}
          points={pts}
          color={i % 3 === 0 ? VOLT : ICE}
          lineWidth={1}
          transparent
          opacity={0.35}
        />
      ))}
      {towers.map((tower, i) => (
        <mesh key={i} position={[tower.x, tower.h / 2, tower.z]}>
          <boxGeometry args={[0.32, tower.h, 0.32]} />
          <meshBasicMaterial
            color={i % 2 ? VOLT : ICE}
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── 4 · The Pivot ─────────────────────────────────────────────────────── */
function Vortex({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    const rand = mulberry32(1990);
    const n = 750;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const a = t * Math.PI * 11;
      const r = 0.25 + t * 2.8;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (rand() - 0.5) * 1.6 * (1 - t * 0.45);
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.3;
  });

  return (
    <group ref={group} position={position} rotation={[0.5, 0, 0.2]}>
      <Points positions={positions} frustumCulled={false}>
        <PointMaterial
          transparent
          color={VOLT}
          size={0.045}
          sizeAttenuation
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    </group>
  );
}

/* ── 5 · Computer Science ──────────────────────────────────────────────── */
function Lattice({ position }: { position: [number, number, number] }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const count = 64; // 4 × 4 × 4 — order out of the vortex

  useEffect(() => {
    if (!mesh.current) return;
    const m = new THREE.Matrix4();
    let i = 0;
    for (let x = 0; x < 4; x++)
      for (let y = 0; y < 4; y++)
        for (let z = 0; z < 4; z++) {
          m.setPosition((x - 1.5) * 0.85, (y - 1.5) * 0.85, (z - 1.5) * 0.85);
          mesh.current.setMatrixAt(i++, m);
        }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.16;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.32) * 0.16;
  });

  return (
    <group ref={group} position={position}>
      <instancedMesh
        ref={mesh}
        args={[undefined, undefined, count] as unknown as [
          THREE.BufferGeometry,
          THREE.Material,
          number,
        ]}
      >
        <boxGeometry args={[0.17, 0.17, 0.17]} />
        <meshBasicMaterial color={ICE} transparent opacity={0.75} />
      </instancedMesh>
      <mesh>
        <boxGeometry args={[3.1, 3.1, 3.1]} />
        <meshBasicMaterial color={VOLT} wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

/* ── 6 · Founder Mode — a launch beacon + four shipped projects ────────── */
function Launchpad({ position }: { position: [number, number, number] }) {
  const beacon = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (beacon.current) {
      beacon.current.rotation.y += delta * 0.5;
      beacon.current.position.y =
        0.4 + Math.sin(state.clock.elapsedTime * 1.1) * 0.18;
    }
    if (orbit.current) orbit.current.rotation.y += delta * 0.32;
  });

  return (
    <group position={position}>
      {/* the beacon — pointing up, always shipping */}
      <mesh ref={beacon}>
        <tetrahedronGeometry args={[0.62, 0]} />
        <meshBasicMaterial color={VOLT} wireframe />
      </mesh>

      {/* four client projects in orbit, each at its own altitude */}
      <group ref={orbit}>
        {[0, 1, 2, 3].map((i) => {
          const a = (i * Math.PI) / 2 + 0.5;
          return (
            <group key={i}>
              <mesh
                position={[
                  Math.cos(a) * 2.3,
                  -0.6 + i * 0.45,
                  Math.sin(a) * 2.3,
                ]}
              >
                <boxGeometry args={[0.3, 0.3, 0.3]} />
                <meshBasicMaterial
                  color={i % 2 ? ICE : VOLT}
                  wireframe
                  transparent
                  opacity={0.85}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* halo ring tying the launch together */}
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[2.3, 0.015, 6, 72]} />
        <meshBasicMaterial color={ICE} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

/* ── 7 · Crossing an Ocean ─────────────────────────────────────────────── */
function Ocean({ position }: { position: [number, number, number] }) {
  const geometry = useMemo(() => {
    const cols = 64;
    const rows = 26;
    const arr = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let x = 0; x < cols; x++)
      for (let z = 0; z < rows; z++) {
        arr[i++] = (x - (cols - 1) / 2) * 0.45;
        arr[i++] = 0;
        arr[i++] = (z - (rows - 1) / 2) * 0.5;
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(
        i,
        Math.sin(x * 0.55 + t * 0.9) * 0.32 + Math.cos(z * 0.85 + t * 0.55) * 0.22
      );
    }
    pos.needsUpdate = true;
  });

  return (
    <group position={position} rotation={[0.18, 0, 0]}>
      <points geometry={geometry} frustumCulled={false}>
        <PointMaterial
          transparent
          color={ICE}
          size={0.055}
          sizeAttenuation
          depthWrite={false}
          opacity={0.7}
        />
      </points>
    </group>
  );
}

/* ── 8 · Now — the node graph ──────────────────────────────────────────── */
function Constellation({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  const lineMat = useRef<THREE.LineBasicMaterial>(null);

  const { nodePositions, edgeGeometry } = useMemo(() => {
    const rand = mulberry32(4242);
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < 42; i++) {
      nodes.push(
        new THREE.Vector3(
          (rand() - 0.5) * 7,
          (rand() - 0.5) * 4.4,
          (rand() - 0.5) * 5
        )
      );
    }
    const flat = new Float32Array(nodes.length * 3);
    nodes.forEach((v, i) => {
      flat[i * 3] = v.x;
      flat[i * 3 + 1] = v.y;
      flat[i * 3 + 2] = v.z;
    });

    const edges: number[] = [];
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++)
        if (nodes[i].distanceTo(nodes[j]) < 2.05) {
          edges.push(
            nodes[i].x, nodes[i].y, nodes[i].z,
            nodes[j].x, nodes[j].y, nodes[j].z
          );
        }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(edges), 3)
    );
    return { nodePositions: flat, edgeGeometry: geo };
  }, []);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.055;
    if (lineMat.current)
      lineMat.current.opacity =
        0.22 + (Math.sin(state.clock.elapsedTime * 1.5) + 1) * 0.07;
  });

  return (
    <group ref={group} position={position}>
      <Points positions={nodePositions} frustumCulled={false}>
        <PointMaterial
          transparent
          color={VOLT}
          size={0.1}
          sizeAttenuation
          depthWrite={false}
          opacity={0.95}
        />
      </Points>
      <lineSegments geometry={edgeGeometry} frustumCulled={false}>
        <lineBasicMaterial ref={lineMat} color={VOLT} transparent opacity={0.28} />
      </lineSegments>
    </group>
  );
}

/* ── assembly ──────────────────────────────────────────────────────────── */
export default function Scene({
  progressRef,
}: {
  progressRef: MutableRefObject<number>;
}) {
  const clusters: [number, number, number][] = [
    [0, 0, 0], //                    1 · Spark
    [0.5, 0.1, -SPACING], //         2 · Robots
    [-0.4, -0.9, -SPACING * 2], //   3 · Electronic City
    [1.3, 0, -SPACING * 3], //       4 · The Pivot
    [-0.5, 0.1, -SPACING * 4], //    5 · Computer Science
    [0.6, 0, -SPACING * 5], //       6 · Founder Mode
    [0, -1.4, -SPACING * 6], //      7 · Crossing an Ocean
    [0, 0, -SPACING * 7], //         8 · Now
  ];

  return (
    <>
      <fog attach="fog" args={[VOID, 9, 30]} />
      <ambientLight intensity={0.5} />
      <Rig progressRef={progressRef} />
      <Floor />
      <Dust />

      <Spark position={clusters[0]} />
      <Robots position={clusters[1]} />
      <CircuitCity position={clusters[2]} />
      <Vortex position={clusters[3]} />
      <Lattice position={clusters[4]} />
      <Launchpad position={clusters[5]} />
      <Ocean position={clusters[6]} />
      <Constellation position={clusters[7]} />

      {/* platform rings under every land-based chapter (not the ocean) */}
      {[0, 1, 3, 4, 5, 7].map((i) => (
        <Platform key={i} position={clusters[i]} />
      ))}
    </>
  );
}
