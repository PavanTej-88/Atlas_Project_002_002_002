import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const BrainNetwork = ({ analysis }) => {
  const groupRef = useRef();

  // Generate nodes based on analysis
  const nodes = useMemo(() => {
    if (!analysis) {
      // Default nodes for idle state
      return Array.from({ length: 30 }, (_, i) => {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 2 + Math.random() * 0.5;

        return {
          position: [
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.sin(phi) * Math.sin(theta),
            radius * Math.cos(phi)
          ],
          color: '#22d3ee',
          size: 0.05 + Math.random() * 0.05,
          speed: 0.001 + Math.random() * 0.002
        };
      });
    }

    // Generate nodes based on mental health indicators
    const indicatorNodes = Object.entries(analysis.mental_health_indicators || {}).map(([name, level], i) => {
      const colorMap = {
        anxiety: '#fb923c',
        depression: '#a78bfa',
        stress: '#ef4444',
        positive: '#4ade80',
        general: '#22d3ee'
      };

      const sizeMap = {
        low: 0.08,
        moderate: 0.12,
        medium: 0.12,
        high: 0.16
      };

      const angle = (i / Object.keys(analysis.mental_health_indicators).length) * Math.PI * 2;
      const radius = 2.5;

      return {
        position: [
          radius * Math.cos(angle),
          Math.sin(angle * 2) * 0.5,
          radius * Math.sin(angle)
        ],
        color: colorMap[name.toLowerCase()] || '#22d3ee',
        size: sizeMap[level.toLowerCase()] || 0.1,
        speed: 0.002
      };
    });

    // Generate pattern nodes from detected patterns
    const patternNodes = (analysis.patterns || []).map((pattern, i) => {
      const angle = (i / (analysis.patterns?.length || 1)) * Math.PI * 2 + Math.PI / 4;
      const radius = 2;

      return {
        position: [
          radius * Math.cos(angle),
          Math.cos(angle * 3) * 0.3,
          radius * Math.sin(angle)
        ],
        color: '#a78bfa', // violet for patterns
        size: 0.1,
        speed: 0.0015
      };
    });

    return [...indicatorNodes, ...patternNodes];
  }, [analysis]);

  // Auto rotate
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <Sphere key={i} args={[node.size, 16, 16]} position={node.position}>
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={0.5}
            transparent
            opacity={0.8}
          />
        </Sphere>
      ))}

      {/* Connecting lines */}
      {nodes.map((node, i) => {
        if (i === 0) return null;
        const prevNode = nodes[i - 1];
        const points = [
          new THREE.Vector3(...prevNode.position),
          new THREE.Vector3(...node.position)
        ];
        const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);

        return (
          <line key={`line-${i}`} geometry={lineGeometry}>
            <lineBasicMaterial color="#22d3ee" opacity={0.2} transparent />
          </line>
        );
      })}
    </group>
  );
};

const BrainVisualization = ({ analysis }) => {
  return (
    <div className="w-full h-full relative" data-testid="brain-visualization">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#22d3ee" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />

        {/* Stars background */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        {/* Brain network */}
        <BrainNetwork analysis={analysis} />

        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={3}
          maxDistance={10}
          autoRotate={!analysis}
          autoRotateSpeed={0.5}
        />
      </Canvas>

      {/* Overlay text */}
      <div className="absolute top-4 left-4 right-4 text-center pointer-events-none">
        <h3 className="text-xl font-bold text-cyan-400 mb-2">Your Mind Map</h3>
        {analysis ? (
          <p className="text-sm text-gray-400">Visualizing your mental state</p>
        ) : (
          <p className="text-sm text-gray-400">Share your thoughts to see your mind map</p>
        )}
      </div>

      {/* Legend */}
      {analysis && (
        <div className="absolute bottom-4 left-4 glass-panel p-3 rounded-lg text-xs space-y-1 pointer-events-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
            <span className="text-gray-300">General</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-violet-400"></div>
            <span className="text-gray-300">Patterns</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-400"></div>
            <span className="text-gray-300">Anxiety</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <span className="text-gray-300">Positive</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrainVisualization;