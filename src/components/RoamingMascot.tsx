"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Box } from "@react-three/drei";
import * as THREE from "three";

function VoxelCrab() {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  
  // Random starting position and movement vectors
  const initialPos = useMemo(() => [
    (Math.random() - 0.5) * viewport.width,
    (Math.random() - 0.5) * viewport.height,
    -5
  ], [viewport]);
  
  const velocity = useRef(new THREE.Vector3(
    (Math.random() - 0.5) * 0.04,
    (Math.random() - 0.5) * 0.04,
    0
  ));

  useFrame((state, delta) => {
    if (!group.current) return;
    
    // Slow rotation
    group.current.rotation.x += delta * 0.2;
    group.current.rotation.y += delta * 0.3;
    
    // Move position
    group.current.position.add(velocity.current);
    
    // Float with sine wave
    group.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.01;

    // Bounce off edges (roughly)
    const boundX = viewport.width / 2;
    const boundY = viewport.height / 2;
    
    if (group.current.position.x > boundX) velocity.current.x = -Math.abs(velocity.current.x);
    if (group.current.position.x < -boundX) velocity.current.x = Math.abs(velocity.current.x);
    if (group.current.position.y > boundY) velocity.current.y = -Math.abs(velocity.current.y);
    if (group.current.position.y < -boundY) velocity.current.y = Math.abs(velocity.current.y);
  });

  const crabColor = "#CE422B"; // Rust Burnt Orange
  const eyeColor = "#111417";

  return (
    <group ref={group} position={new THREE.Vector3(...initialPos)} scale={0.5}>
      {/* Body */}
      <Box args={[4, 2, 2]} position={[0, 0, 0]}>
        <meshStandardMaterial color={crabColor} />
      </Box>
      {/* Left Eye Stalk */}
      <Box args={[0.5, 1, 0.5]} position={[-1, 1.5, 0]}>
        <meshStandardMaterial color={crabColor} />
      </Box>
      {/* Right Eye Stalk */}
      <Box args={[0.5, 1, 0.5]} position={[1, 1.5, 0]}>
        <meshStandardMaterial color={crabColor} />
      </Box>
      {/* Left Eye */}
      <Box args={[0.8, 0.8, 0.8]} position={[-1, 2, 0.2]}>
        <meshStandardMaterial color={eyeColor} />
      </Box>
      {/* Right Eye */}
      <Box args={[0.8, 0.8, 0.8]} position={[1, 2, 0.2]}>
        <meshStandardMaterial color={eyeColor} />
      </Box>
      {/* Left Claw */}
      <Box args={[1.5, 1.5, 1]} position={[-2.5, 0, 0.5]}>
        <meshStandardMaterial color={crabColor} />
      </Box>
      {/* Right Claw */}
      <Box args={[1.5, 1.5, 1]} position={[2.5, 0, 0.5]}>
        <meshStandardMaterial color={crabColor} />
      </Box>
    </group>
  );
}

export function RoamingMascot() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
      <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        <VoxelCrab />
      </Canvas>
    </div>
  );
}
