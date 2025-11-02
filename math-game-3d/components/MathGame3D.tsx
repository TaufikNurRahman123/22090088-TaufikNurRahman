"use client";

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Float, Sphere, Box } from '@react-three/drei';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface MathGame3DProps {
  question: {
    num1: number;
    num2: number;
    operator: string;
    answer: number;
  } | null;
  feedback: 'correct' | 'wrong' | null;
  isPlaying: boolean;
}

function AnimatedNumber({ 
  value, 
  position, 
  color 
}: { 
  value: string; 
  position: [number, number, number]; 
  color: string;
}) {
  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.5}
    >
      <Text
        position={position}
        fontSize={1.5}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="/fonts/bold.woff"
      >
        {value}
      </Text>
    </Float>
  );
}

function FeedbackEffect({ feedback }: { feedback: 'correct' | 'wrong' | null }) {
  if (!feedback) return null;

  return (
    <Float speed={4} floatIntensity={2}>
      <Text
        position={[0, 2, 0]}
        fontSize={1.2}
        color={feedback === 'correct' ? '#22c55e' : '#ef4444'}
        anchorX="center"
        anchorY="middle"
      >
        {feedback === 'correct' ? '✓ Benar!' : '✗ Salah'}
      </Text>
    </Float>
  );
}

function Scene({ question, feedback, isPlaying }: MathGame3DProps) {
  if (!isPlaying) {
    return (
      <>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Float speed={1} rotationIntensity={1} floatIntensity={1}>
          <Sphere args={[1, 32, 32]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.3} />
          </Sphere>
        </Float>
        <Text
          position={[0, -2, 0]}
          fontSize={0.5}
          color="#6366f1"
          anchorX="center"
          anchorY="middle"
        >
          Tekan Mulai Game
        </Text>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
      </>
    );
  }

  if (!question) return null;

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#fbbf24" />
      
      {/* Number 1 */}
      <group position={[-3, 0, 0]}>
        <Float speed={2} floatIntensity={0.5}>
          <Sphere args={[0.8, 32, 32]}>
            <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.3} />
          </Sphere>
        </Float>
        <AnimatedNumber value={question.num1.toString()} position={[0, 0, 0]} color="#ffffff" />
      </group>

      {/* Operator */}
      <group position={[0, 0, 0]}>
        <Float speed={2.5} floatIntensity={0.3}>
          <Box args={[1, 1, 1]}>
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.3} />
          </Box>
        </Float>
        <AnimatedNumber value={question.operator} position={[0, 0, 0]} color="#ffffff" />
      </group>

      {/* Number 2 */}
      <group position={[3, 0, 0]}>
        <Float speed={2} floatIntensity={0.5}>
          <Sphere args={[0.8, 32, 32]}>
            <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.3} />
          </Sphere>
        </Float>
        <AnimatedNumber value={question.num2.toString()} position={[0, 0, 0]} color="#ffffff" />
      </group>

      {/* Equals Sign */}
      <Text
        position={[0, -1.5, 0]}
        fontSize={1}
        color="#fbbf24"
        anchorX="center"
        anchorY="middle"
      >
        =
      </Text>

      {/* Question Mark */}
      <group position={[0, -2.5, 0]}>
        <Float speed={3} floatIntensity={0.8}>
          <Text
            fontSize={1.5}
            color="#10b981"
            anchorX="center"
            anchorY="middle"
          >
            ?
          </Text>
        </Float>
      </group>

      {/* Feedback */}
      <FeedbackEffect feedback={feedback} />

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
    </>
  );
}

export default function MathGame3D({ question, feedback, isPlaying }: MathGame3DProps) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <Scene question={question} feedback={feedback} isPlaying={isPlaying} />
      </Canvas>
    </div>
  );
}
