"use client";

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Float, Center } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingNumber({ position, number, color }: { position: [number, number, number], number: string, color: string }) {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
      floatingRange={[-0.5, 0.5]}
    >
      <Center position={position}>
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
        </mesh>
        <Text
          position={[0, 0, 0.6]}
          fontSize={0.5}
          color="#333"
          anchorX="center"
          anchorY="middle"
        >
          {number}
        </Text>
      </Center>
    </Float>
  );
}

function Scene() {
  const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '×', '÷'];
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      {numbers.map((num, index) => {
        const angle = (index / numbers.length) * Math.PI * 2;
        const radius = 5;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.5;
        const z = Math.sin(angle * 2) * 2;
        
        return (
          <FloatingNumber
            key={index}
            position={[x, y, z]}
            number={num}
            color={colors[index % colors.length]}
          />
        );
      })}
      
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}

export default function FloatingNumbers() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <Scene />
    </Canvas>
  );
}
