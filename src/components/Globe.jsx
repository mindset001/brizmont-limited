import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Stars } from "@react-three/drei";
import * as THREE from "three";
import { HQ, NODES } from "../data/geo";

const RADIUS = 1.7;

function latLonToVector3(lat, lon, radius) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function ArcLine({ start, end, delay }) {
  const lineRef = useRef();

  const points = useMemo(() => {
    const mid = start.clone().add(end).multiplyScalar(0.5);
    mid.setLength(RADIUS * 1.35);
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    return curve.getPoints(48);
  }, [start, end]);

  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const t = clock.getElapsedTime() * 0.6 + delay;
    lineRef.current.material.opacity = 0.25 + Math.max(0, Math.sin(t)) * 0.55;
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      color="#f0cf6b"
      lineWidth={1.1}
      transparent
      opacity={0.4}
    />
  );
}

function Node({ position, pulseDelay }) {
  const haloRef = useRef();

  useFrame(({ clock }) => {
    if (!haloRef.current) return;
    const t = clock.getElapsedTime() * 1.4 + pulseDelay;
    const s = 1 + Math.sin(t) * 0.35;
    haloRef.current.scale.setScalar(s);
    haloRef.current.material.opacity = 0.35 + Math.sin(t) * 0.2;
  });

  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshBasicMaterial color="#f7e3a1" />
      </mesh>
      <mesh ref={haloRef}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial
          color="#3fd8e0"
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function GlobeRig() {
  const groupRef = useRef();
  const { pointer } = useThree();

  const hqVec = useMemo(() => latLonToVector3(HQ.lat, HQ.lon, RADIUS), []);
  const nodeVecs = useMemo(
    () => NODES.map((n) => ({ ...n, vec: latLonToVector3(n.lat, n.lon, RADIUS) })),
    [],
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.09;
    const targetX = pointer.y * 0.15;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.04);
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[RADIUS, 3]} />
        <meshBasicMaterial
          color="#3fd8e0"
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 48, 48]} />
        <meshStandardMaterial
          color="#0b1424"
          roughness={0.85}
          metalness={0.2}
          transparent
          opacity={0.92}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[RADIUS * 1.08, 48, 48]} />
        <meshBasicMaterial
          color="#3fd8e0"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>

      {nodeVecs.map((n, i) => (
        <Node key={n.name} position={n.vec} pulseDelay={i} />
      ))}

      {nodeVecs
        .filter((n) => n.name !== HQ.name)
        .map((n, i) => (
          <ArcLine key={n.name} start={hqVec} end={n.vec} delay={i * 0.8} />
        ))}
    </group>
  );
}

export default function GlobeScene({ className = "" }) {
  return (
    <Canvas
      className={className}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 5.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 5]} intensity={1.1} color="#f0cf6b" />
      <pointLight position={[-4, -2, -3]} intensity={0.6} color="#3fd8e0" />
      <Stars radius={70} depth={40} count={2200} factor={3} saturation={0} fade speed={0.6} />
      <GlobeRig />
    </Canvas>
  );
}
