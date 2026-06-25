import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const boxEdges = new Map();
function edgesFor(width, height) {
  const key = `${width}-${height}`;
  if (!boxEdges.has(key)) {
    boxEdges.set(key, new THREE.EdgesGeometry(new THREE.BoxGeometry(width, height, width)));
  }
  return boxEdges.get(key);
}

function Building({ position, height, width = 0.5, seed = 0 }) {
  const windows = useMemo(() => {
    const rows = Math.floor(height / 0.15);
    const cols = 3;
    const arr = [];
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        arr.push({
          y: 0.1 + r * 0.15,
          x: (c - (cols - 1) / 2) * (width * 0.32),
          lit: rand() > 0.4,
        });
      }
    }
    return arr;
  }, [height, width, seed]);

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, width]} />
        <meshStandardMaterial color="#142036" roughness={0.45} metalness={0.45} />
      </mesh>
      <lineSegments position={[0, height / 2, 0]} geometry={edgesFor(width, height)}>
        <lineBasicMaterial color="#5fe4ea" transparent opacity={0.55} />
      </lineSegments>
      {windows.map((w, i) => (
        <mesh key={i} position={[w.x, w.y, width / 2 + 0.004]}>
          <planeGeometry args={[width * 0.22, 0.075]} />
          <meshBasicMaterial
            color={w.lit ? "#f7e3a1" : "#24324a"}
            transparent
            opacity={w.lit ? 1 : 0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function Beacon({ topY }) {
  const ringRef = useRef();
  const coreRef = useRef();
  const haloRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pulse = (t * 0.7) % 1.4;
    if (ringRef.current) {
      ringRef.current.scale.setScalar(0.3 + pulse * 0.8);
      ringRef.current.material.opacity = Math.max(0, 0.65 - pulse * 0.45);
    }
    if (coreRef.current) {
      coreRef.current.material.opacity = 0.7 + Math.sin(t * 3) * 0.3;
    }
    if (haloRef.current) {
      haloRef.current.material.opacity = 0.3 + Math.sin(t * 2) * 0.1;
    }
  });

  return (
    <group position={[0, topY, 0]}>
      <pointLight color="#f0cf6b" intensity={1.4} distance={2.2} />
      <mesh ref={haloRef}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color="#f7e3a1" transparent opacity={0.3} />
      </mesh>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#fff3d2" transparent />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.34, 0.4, 48]} />
        <meshBasicMaterial color="#d4af37" transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Rig() {
  const groupRef = useRef();
  const { pointer } = useThree();

  const layout = useMemo(
    () => [
      { x: -0.75, z: -0.15, h: 1.1, seed: 11 },
      { x: -0.18, z: 0.32, h: 1.65, seed: 37 },
      { x: 0.42, z: -0.08, h: 2.3, seed: 53 },
      { x: 0.95, z: 0.28, h: 0.95, seed: 71 },
    ],
    [],
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.16;
    const targetX = pointer.y * 0.08;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
  });

  const tallest = layout.reduce((a, b) => (b.h > a.h ? b : a));

  return (
    <group ref={groupRef} position={[0, -1.05, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.8, 48]} />
        <meshBasicMaterial color="#0f1729" transparent opacity={0.7} />
      </mesh>
      {layout.map((b, i) => (
        <Building key={i} position={[b.x, 0, b.z]} height={b.h} seed={b.seed} />
      ))}
      <Beacon topY={tallest.h + 0.2} />
    </group>
  );
}

export default function ContactScene({ className = "" }) {
  return (
    <Canvas
      className={className}
      dpr={[1, 1.75]}
      camera={{ position: [2.7, 1.5, 3.3], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <hemisphereLight args={["#3fd8e0", "#060a12", 0.5]} />
      <pointLight position={[3, 4, 3]} intensity={1.4} color="#f0cf6b" />
      <pointLight position={[-3, 1.5, -2]} intensity={0.8} color="#3fd8e0" />
      <Rig />
    </Canvas>
  );
}
