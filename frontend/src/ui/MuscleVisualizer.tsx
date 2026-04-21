import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface BodyPartProps {
  position: [number, number, number];
  args: [number, number, number?];
  name: string;
  shape: 'box' | 'cylinder' | 'sphere';
  selectedPart: string | null;
  onSelect: (name: string) => void;
}

const BodyPart: React.FC<BodyPartProps> = ({ position, args, name, shape, selectedPart, onSelect }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const isSelected = selectedPart === name;
  const [hovered, setHovered] = useState(false);

  let Geometry;
  if (shape === 'box') {
    Geometry = <boxGeometry args={args as [number, number, number]} />;
  } else if (shape === 'cylinder') {
    // topRadius, bottomRadius, height, radialSegments
    Geometry = <cylinderGeometry args={[args[0], args[0], args[1], 16]} />;
  } else {
    Geometry = <sphereGeometry args={[args[0], 16, 16]} />;
  }

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={(e) => { e.stopPropagation(); onSelect(name); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
    >
      {Geometry}
      <meshStandardMaterial 
        color={isSelected ? '#ef4444' : hovered ? '#fca5a5' : '#e2e8f0'} 
        roughness={0.6}
        metalness={0.1}
      />
    </mesh>
  );
};

interface MuscleVisualizerProps {
  onPartSelect?: (part: string) => void;
}

export default function MuscleVisualizer({ onPartSelect }: MuscleVisualizerProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (partName: string) => {
    setSelected(prev => prev === partName ? null : partName);
    if (onPartSelect) {
      onPartSelect(partName);
    }
  };

  return (
    <div className="w-full h-full relative bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden shadow-inner">
      <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <Environment preset="city" />
        
        <group position={[0, -2, 0]}>
          {/* Head */}
          <BodyPart name="Head" shape="sphere" args={[0.5, 0, 0]} position={[0, 4.5, 0]} selectedPart={selected} onSelect={handleSelect} />
          {/* Neck */}
          <BodyPart name="Neck" shape="cylinder" args={[0.2, 0.4]} position={[0, 3.8, 0]} selectedPart={selected} onSelect={handleSelect} />
          {/* Torso */}
          <BodyPart name="Torso" shape="box" args={[1.5, 2, 0.8]} position={[0, 2.6, 0]} selectedPart={selected} onSelect={handleSelect} />
          
          {/* Left Arm */}
          <BodyPart name="Left Shoulder" shape="sphere" args={[0.3, 0]} position={[-1, 3.4, 0]} selectedPart={selected} onSelect={handleSelect} />
          <BodyPart name="Left Bicep" shape="cylinder" args={[0.25, 1.2]} position={[-1.2, 2.5, 0]} selectedPart={selected} onSelect={handleSelect} />
          <BodyPart name="Left Forearm" shape="cylinder" args={[0.2, 1.2]} position={[-1.3, 1.2, 0]} selectedPart={selected} onSelect={handleSelect} />
          
          {/* Right Arm */}
          <BodyPart name="Right Shoulder" shape="sphere" args={[0.3, 0]} position={[1, 3.4, 0]} selectedPart={selected} onSelect={handleSelect} />
          <BodyPart name="Right Bicep" shape="cylinder" args={[0.25, 1.2]} position={[1.2, 2.5, 0]} selectedPart={selected} onSelect={handleSelect} />
          <BodyPart name="Right Forearm" shape="cylinder" args={[0.2, 1.2]} position={[1.3, 1.2, 0]} selectedPart={selected} onSelect={handleSelect} />
          
          {/* Left Leg */}
          <BodyPart name="Left Thigh" shape="cylinder" args={[0.35, 1.6]} position={[-0.4, 0.8, 0]} selectedPart={selected} onSelect={handleSelect} />
          <BodyPart name="Left Calf" shape="cylinder" args={[0.25, 1.4]} position={[-0.4, -0.7, 0]} selectedPart={selected} onSelect={handleSelect} />
          
          {/* Right Leg */}
          <BodyPart name="Right Thigh" shape="cylinder" args={[0.35, 1.6]} position={[0.4, 0.8, 0]} selectedPart={selected} onSelect={handleSelect} />
          <BodyPart name="Right Calf" shape="cylinder" args={[0.25, 1.4]} position={[0.4, -0.7, 0]} selectedPart={selected} onSelect={handleSelect} />

        </group>
        
        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <OrbitControls minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2} enableZoom={true} />
      </Canvas>

      <div className="absolute bottom-4 left-4 right-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-3 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm flex items-center justify-between pointer-events-none">
        <div>
          <p className="text-sm text-gray-500 font-medium">Selected Region</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white capitalize">
            {selected || 'None'}
          </p>
        </div>
        <p className="text-xs text-gray-400">Drag to rotate • Scroll to zoom</p>
      </div>
    </div>
  );
}
