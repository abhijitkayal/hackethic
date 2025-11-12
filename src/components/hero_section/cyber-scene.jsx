import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NeonCore() {
  const meshRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t / 2) * 0.25;
      meshRef.current.rotation.y = t / 2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.3;
      innerRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group>
      {/* Outer Wireframe */}
      <group ref={meshRef}>
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshStandardMaterial
            color="#00ffff"
            wireframe
            opacity={0.4}
            transparent
          />
        </mesh>
      </group>

      {/* Inner Rotating Core */}
      <group ref={innerRef}>
        <Sphere args={[1, 32, 32]}>
          <MeshDistortMaterial
            color="#8b5cf6"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            emissive="#8b5cf6"
            emissiveIntensity={0.6}
          />
        </Sphere>
      </group>

      {/* Glowing Center */}
      <mesh>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={2}
          metalness={1}
          roughness={0}
        />
      </mesh>

      {/* Orbiting Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 16, 100]} />
        <meshBasicMaterial color="#00ffff" transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[1.6, 0.02, 16, 100]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const ref = useRef();
  const count = 3000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 2;
      const angle = Math.random() * 2 * Math.PI;
      const y = (Math.random() - 0.5) * 4;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    return pos;
  }, [count]);

  const colors = useMemo(() => {
    const cols = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      if (rand < 0.4) {
        // Cyan
        cols[i * 3] = 0.0;
        cols[i * 3 + 1] = 1.0;
        cols[i * 3 + 2] = 1.0;
      } else if (rand < 0.7) {
        // Purple
        cols[i * 3] = 0.66;
        cols[i * 3 + 1] = 0.36;
        cols[i * 3 + 2] = 0.97;
      } else {
        // Green
        cols[i * 3] = 0.0;
        cols[i * 3 + 1] = 1.0;
        cols[i * 3 + 2] = 0.5;
      }
    }
    return cols;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        transparent
        opacity={0.8}
        vertexColors
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function HolographicGrid() {
  const gridSize = 20;
  const gridDivisions = 40;
  const gridRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (gridRef.current) {
      gridRef.current.material.opacity = 0.25 + Math.sin(t * 2) * 0.08;
      gridRef.current.position.y = -2 + Math.sin(t * 0.5) * 0.1;
    }
  });

  return (
    <>
      <gridHelper
        ref={gridRef}
        args={[gridSize, gridDivisions, "#06b6d4", "#0ea5e9"]}
        position={[0, -2, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, 0]}>
        <planeGeometry args={[gridSize, gridSize]} />
        <meshBasicMaterial
          color="#020617"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

function DataStreams() {
  const linesRef = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    linesRef.current.forEach((line, i) => {
      if (line) {
        line.position.y = -3 + ((t * 2 + i) % 6);
        line.material.opacity = Math.sin((t * 2 + i) % 6) * 0.5 + 0.3;
      }
    });
  });

  return (
    <group>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 3;
        return (
          <mesh
            key={i}
            ref={(el) => (linesRef.current[i] = el)}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
          >
            <boxGeometry args={[0.02, 0.8, 0.02]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#00ffff" : "#a855f7"}
              transparent
            />
          </mesh>
        );
      })}
    </group>
  );
}

const CyberScene = () => (
  <div className="relative h-[450px] w-full sm:h-[550px]">
    <Canvas
      shadows
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 1, 11], fov: 50 }}
    >
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 8, 20]} />
      
      {/* Lighting Setup */}
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#06b6d4" />
      <spotLight
        position={[8, 8, 8]}
        angle={0.5}
        penumbra={1}
        intensity={2}
        castShadow
        color="#00ffff"
      />
      <spotLight
        position={[-8, 8, -8]}
        angle={0.5}
        penumbra={1}
        intensity={1.5}
        color="#a855f7"
      />
      
      {/* Main Elements */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <NeonCore />
      </Float>
      <ParticleField />
      <DataStreams />
      <HolographicGrid />
      
      {/* Camera Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.8}
        maxPolarAngle={Math.PI / 1.6}
        minPolarAngle={Math.PI / 3.5}
        minDistance={8}
        maxDistance={14}
      />
    </Canvas>
    
    {/* Overlay Effects */}
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-90" />
      <div className="scanlines absolute inset-0 opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-600/5" />
    </div>
  </div>
);

export default CyberScene;

