// Hero3D — soft clay shapes (Claymorphism mood)
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, RoundedBox } from "@react-three/drei";
import { useRef } from "react";

const BRAND = "#a855f7";
const ACCENT = "#ec4899";
const SOFT = "#ffd9c0";

function ClaySphere({ position, color, scale = 1 }) {
  const ref = useRef();
  useFrame((s, dt) => {
    if (ref.current) {
      ref.current.rotation.x += dt * 0.2;
      ref.current.rotation.y += dt * 0.15;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.4}>
      <mesh ref={ref} position={position} scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />
      </mesh>
    </Float>
  );
}

function ClayPill({ position, color }) {
  const ref = useRef();
  useFrame((s, dt) => { if (ref.current) ref.current.rotation.z += dt * 0.1; });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.0}>
      <mesh ref={ref} position={position} rotation={[0, 0, Math.PI / 4]}>
        <capsuleGeometry args={[0.5, 1.4, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
      </mesh>
    </Float>
  );
}

function ClayCube({ position, color }) {
  const ref = useRef();
  useFrame((s, dt) => {
    if (ref.current) {
      ref.current.rotation.x += dt * 0.15;
      ref.current.rotation.y += dt * 0.2;
    }
  });
  return (
    <Float speed={1.0} rotationIntensity={0.5} floatIntensity={0.8}>
      <RoundedBox ref={ref} args={[1.4, 1.4, 1.4]} radius={0.4} smoothness={6} position={position}>
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />
      </RoundedBox>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      shadows
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} castShadow />
      <directionalLight position={[-3, 2, 2]} intensity={0.4} color={BRAND} />
      <ClaySphere position={[-2.5, 1, 0]} color={BRAND} scale={1.1} />
      <ClayCube position={[2.6, -0.4, -1]} color={ACCENT} />
      <ClayPill position={[0.5, 1.8, -0.5]} color={SOFT} />
      <ClaySphere position={[2.2, 1.6, -2]} color={SOFT} scale={0.7} />
      <ContactShadows position={[0, -2.4, 0]} opacity={0.4} scale={12} blur={3} far={4} />
    </Canvas>
  );
}
