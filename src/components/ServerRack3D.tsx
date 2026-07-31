"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Environment, ContactShadows, QuadraticBezierLine } from "@react-three/drei";
import React, { useRef, useState, ReactNode } from "react";
import * as THREE from "three";

export interface SkillCategory {
  title: string;
  skills: string[];
  description?: ReactNode;
}

interface ServerRackProps {
  categories: SkillCategory[];
}

function BlinkingLED({ position, color = "lime", blinkRate = 0.5 }: { position: [number, number, number], color?: string, blinkRate?: number }) {
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const [offset] = useState(() => Math.random() * 10);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      const time = clock.getElapsedTime();
      const blink = Math.sin((time + offset) * Math.PI * 2 * blinkRate) > 0.8 ? 1 : 0.2;
      materialRef.current.emissiveIntensity = blink * 2;
    }
  });

  return (
    <mesh position={position}>
      <boxGeometry args={[0.04, 0.04, 0.02]} />
      <meshStandardMaterial 
        ref={materialRef}
        color={color}
        emissive={color}
        emissiveIntensity={1}
        toneMapped={false}
      />
    </mesh>
  );
}

function ServerBlade({ category, position, index }: { category: SkillCategory, position: [number, number, number], index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Rack rests slightly out so it's always visible, and slides further on hover
      const targetZ = hovered ? 0.4 : 0.15;
      meshRef.current.position.z = THREE.MathUtils.damp(meshRef.current.position.z, targetZ, 4, delta);
    }
  });

  return (
    <group position={position}>
      <mesh 
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        {/* Main Chassis */}
        <boxGeometry args={[4, 0.8, 2]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={1.5}
        />
        
        {/* Built-in LCD Screen Base (Strictly Fills Complete Rack) */}
        <mesh position={[0, 0, 1.01]}>
          <boxGeometry args={[4.02, 0.82, 0.02]} />
          <meshStandardMaterial color="#001500" emissive="#001100" emissiveIntensity={1} metalness={0.5} roughness={0.8} />
        </mesh>

        {/* Three vertical lights on the left edge of the rack */}
        <BlinkingLED position={[-1.85, 0.2, 1.03]} color="#22c55e" blinkRate={1.5} />
        <BlinkingLED position={[-1.85, 0, 1.03]} color="#22c55e" blinkRate={0.8} />
        <BlinkingLED position={[-1.85, -0.2, 1.03]} color={index % 2 === 0 ? "#eab308" : "#22c55e"} blinkRate={0.2} />

        {/* Jumper Wires connecting to Timeline Explanations */}
        {index % 2 === 0 ? (
          <>
            <QuadraticBezierLine 
              start={[-2.0, 0, 1.0]} 
              end={[-3.7, 0, 0.5]} 
              mid={[-2.8, 0.5, 0.8]} 
              color="#22c55e"
              lineWidth={2}
            />
            <Html position={[-3.7, 0, 0.5]} center distanceFactor={5}>
              <div className="w-[300px] md:w-[350px] bg-[#000500]/95 border border-green-500/40 p-5 rounded-sm backdrop-blur-xl shadow-[0_0_30px_rgba(34,197,94,0.15)] flex flex-col gap-2 relative">
                <div className="text-green-500 font-mono text-sm tracking-widest uppercase font-bold">Stack 0{index + 1}</div>
                <h4 className="text-green-300 font-mono font-bold text-xl">{category.title}</h4>
                <p className="text-green-100/80 font-sans text-sm md:text-base leading-relaxed mt-2">
                  {category.description}
                </p>
              </div>
            </Html>
          </>
        ) : (
          <>
            <QuadraticBezierLine 
              start={[2.0, 0, 1.0]} 
              end={[3.7, 0, 0.5]} 
              mid={[2.8, 0.5, 0.8]} 
              color="#eab308"
              lineWidth={2}
            />
            <Html position={[3.7, 0, 0.5]} center distanceFactor={5}>
              <div className="w-[300px] md:w-[350px] bg-[#000500]/95 border border-yellow-500/40 p-5 rounded-sm backdrop-blur-xl shadow-[0_0_30px_rgba(234,179,8,0.15)] flex flex-col gap-2 relative text-right items-end">
                <div className="text-yellow-500 font-mono text-sm tracking-widest uppercase font-bold">Stack 0{index + 1}</div>
                <h4 className="text-yellow-300 font-mono font-bold text-xl">{category.title}</h4>
                <p className="text-yellow-100/80 font-sans text-sm md:text-base leading-relaxed mt-2 text-right">
                  {category.description}
                </p>
              </div>
            </Html>
          </>
        )}

        {/* High-Resolution HTML Display embedded exactly on the screen base */}
        <Html 
          transform 
          position={[0, 0, 1.03]} 
          distanceFactor={0.5} // Tightly scaled for ultra-high-res 
          style={{ pointerEvents: 'none', width: '2200px', height: '440px' }} // Massive DOM element scaled down for maximum sharpness
        >
          <div className="w-full h-full bg-[#001200] shadow-[inset_0_0_60px_rgba(34,197,94,0.4)] flex flex-col justify-center pl-[220px] pr-[100px] relative overflow-hidden" style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
            
            {/* Glossy Screen Overlay */}
            <div 
              className="absolute inset-0 z-20 pointer-events-none" 
              style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 40%, rgba(0,0,0,0.6) 100%)' }}
            ></div>

            {/* Retro scanlines overlay - Made much finer and more subtle to avoid Moire/blur */}
            <div 
              className="absolute inset-0 opacity-[0.02] pointer-events-none z-0" 
              style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 4px)' }}
            ></div>
            
            <div className="flex items-center justify-between relative z-10 w-full gap-12">
              {/* Category Title taking up left half */}
              <div className="flex flex-col max-w-[50%]">
                <h3 className="font-mono font-black uppercase text-green-300 drop-shadow-[0_0_20px_rgba(34,197,94,1)] text-[72px] tracking-widest leading-none">
                  {category.title}
                </h3>
              </div>
              
              {/* Technical Info (Skills) - Massive, bold, sharp tags on right half */}
              <div className="flex flex-wrap gap-8 justify-end max-w-[50%]">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="bg-[#002a00] text-green-100 px-10 py-5 font-mono font-bold border-[5px] border-green-400/80 shadow-[0_0_15px_rgba(34,197,94,0.7)] whitespace-nowrap text-[48px] tracking-wide"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Html>
      </mesh>
    </group>
  );
}

function Cabinet() {
  return (
    <group position={[0, -0.5, 0]}>
      {/* Back panel */}
      <mesh position={[0, 0, -1.2]} receiveShadow castShadow>
        <boxGeometry args={[4.2, 5.2, 0.1]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.7} roughness={0.5} />
      </mesh>
      
      {/* Side panels */}
      <mesh position={[-2.1, 0, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.1, 5.2, 2.4]} />
        <meshStandardMaterial color="#111" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[2.1, 0, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.1, 5.2, 2.4]} />
        <meshStandardMaterial color="#111" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Top panel */}
      <mesh position={[0, 2.65, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.2, 0.1, 2.4]} />
        <meshStandardMaterial color="#111" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Bottom panel */}
      <mesh position={[0, -2.65, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.2, 0.1, 2.4]} />
        <meshStandardMaterial color="#111" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Front Rails */}
      <mesh position={[-2.0, 0, 1.15]} receiveShadow castShadow>
        <boxGeometry args={[0.1, 5.2, 0.1]} />
        <meshStandardMaterial color="#222" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[2.0, 0, 1.15]} receiveShadow castShadow>
        <boxGeometry args={[0.1, 5.2, 0.1]} />
        <meshStandardMaterial color="#222" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function ServerRack3D({ categories }: ServerRackProps) {
  return (
    <div className="w-full h-[700px] md:h-[800px] relative cursor-grab active:cursor-grabbing">
      <div className="absolute inset-0 bg-green-500/5 blur-[120px] rounded-full opacity-40 pointer-events-none"></div>
      
      <Canvas shadows camera={{ position: [0, 0, 7.5], fov: 45 }}>
        
        {/* Lighting setup for metallic look */}
        <ambientLight intensity={0.4} />
        <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={1.5} castShadow shadow-bias={-0.0001} />
        <spotLight position={[-10, -10, 10]} angle={0.3} penumbra={1} intensity={0.5} color="#22c55e" />
        <pointLight position={[0, 0, 5]} intensity={0.2} color="#22c55e" />
        
        {/* HDRI Environment for realistic metal reflections */}
        <Environment preset="city" />

        <group position={[0, 0.5, 0]}>
          <Cabinet />
          
          {categories.map((cat, i) => {
            const spacing = 0.95;
            const yOffset = 1.9;
            const posY = yOffset - (i * spacing);
            
            return (
              <ServerBlade 
                key={i} 
                index={i}
                category={cat} 
                position={[0, posY - 0.5, 0]} 
              />
            );
          })}
        </group>

        {/* Ambient floor shadow */}
        <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#000000" />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 1.7}
          minAzimuthAngle={-Math.PI / 6}
          maxAzimuthAngle={Math.PI / 6}
        />
      </Canvas>
    </div>
  );
}
