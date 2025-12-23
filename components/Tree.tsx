
import React, { useMemo } from 'react';
import Foliage from './Foliage';
import Ornaments from './Ornaments';
import { TreeState, OrnamentData, FoliageData } from '../types';
import { TREE_CONFIG, COLORS } from '../constants';
import * as THREE from 'three';

interface TreeProps {
  state: TreeState;
}

const Tree: React.FC<TreeProps> = ({ state }) => {
  // Generate Foliage Data
  const foliageData = useMemo<FoliageData>(() => {
    const chaos = new Float32Array(TREE_CONFIG.FOLIAGE_COUNT * 3);
    const target = new Float32Array(TREE_CONFIG.FOLIAGE_COUNT * 3);
    const sizes = new Float32Array(TREE_CONFIG.FOLIAGE_COUNT);
    const colors = new Float32Array(TREE_CONFIG.FOLIAGE_COUNT * 3);

    const goldColor = new THREE.Color(COLORS.GOLD_LUXURY);
    const emeraldColor = new THREE.Color(COLORS.EMERALD_DEEP);

    for (let i = 0; i < TREE_CONFIG.FOLIAGE_COUNT; i++) {
      const i3 = i * 3;
      
      // Chaos: Sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = Math.random() * TREE_CONFIG.CHAOS_RADIUS;
      chaos[i3] = r * Math.sin(phi) * Math.cos(theta);
      chaos[i3+1] = r * Math.sin(phi) * Math.sin(theta);
      chaos[i3+2] = r * Math.cos(phi);

      // Target: Cone
      const y = Math.random() * TREE_CONFIG.HEIGHT;
      const ratio = 1 - (y / TREE_CONFIG.HEIGHT);
      const radiusAtY = ratio * TREE_CONFIG.RADIUS;
      const angle = Math.random() * Math.PI * 2;
      
      // Add some volume inside the cone
      const dist = Math.sqrt(Math.random()) * radiusAtY;
      
      target[i3] = dist * Math.cos(angle);
      target[i3+1] = y;
      target[i3+2] = dist * Math.sin(angle);

      sizes[i] = Math.random() * 0.15 + 0.05;
      
      const mixFactor = Math.random();
      const color = emeraldColor.clone().lerp(goldColor, mixFactor * 0.3);
      colors[i3] = color.r;
      colors[i3+1] = color.g;
      colors[i3+2] = color.b;
    }

    return { chaosPositions: chaos, targetPositions: target, sizes, colors };
  }, []);

  // Generate Ornament Data
  const ornaments = useMemo<OrnamentData[]>(() => {
    const data: OrnamentData[] = [];
    const types: ('BALL' | 'GIFT' | 'LIGHT')[] = ['BALL', 'GIFT', 'LIGHT'];
    const ornamentColors = [COLORS.GOLD_BRIGHT, COLORS.RED_LUXURY, COLORS.WHITE_SNOW, COLORS.EMERALD_LIGHT];

    for (let i = 0; i < TREE_CONFIG.ORNAMENT_COUNT; i++) {
      // Chaos
      const r = Math.random() * TREE_CONFIG.CHAOS_RADIUS;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      const chaosPos: [number, number, number] = [
        r * Math.sin(p) * Math.cos(t),
        r * Math.sin(p) * Math.sin(t),
        r * Math.cos(p)
      ];

      // Target (Surface of the cone)
      const y = Math.random() * (TREE_CONFIG.HEIGHT - 1) + 0.5;
      const ratio = 1 - (y / TREE_CONFIG.HEIGHT);
      const radiusAtY = ratio * TREE_CONFIG.RADIUS;
      const angle = Math.random() * Math.PI * 2;
      
      const targetPos: [number, number, number] = [
        radiusAtY * Math.cos(angle),
        y,
        radiusAtY * Math.sin(angle)
      ];

      const type = types[i % 3];
      const weight = type === 'GIFT' ? 0.05 : type === 'BALL' ? 0.08 : 0.12;

      data.push({
        id: i,
        chaosPosition: chaosPos,
        targetPosition: targetPos,
        type,
        color: ornamentColors[i % ornamentColors.length],
        weight
      });
    }
    return data;
  }, []);

  return (
    <group position={[0, -TREE_CONFIG.HEIGHT / 2, 0]}>
      {/* Tree Trunk */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <cylinderGeometry args={[0.4, 0.6, 1, 12]} />
        <meshStandardMaterial color="#2d1d09" roughness={0.8} />
      </mesh>
      
      {/* Tree Star */}
      <group position={[0, TREE_CONFIG.HEIGHT, 0]}>
         <mesh>
            <octahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial 
              color={COLORS.GOLD_BRIGHT} 
              emissive={COLORS.GOLD_LUXURY} 
              emissiveIntensity={2} 
              metalness={1} 
              roughness={0.1} 
            />
         </mesh>
      </group>

      <Foliage data={foliageData} state={state} />
      <Ornaments data={ornaments} state={state} />
    </group>
  );
};

export default Tree;
