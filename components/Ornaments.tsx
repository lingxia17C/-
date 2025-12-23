
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TreeState, OrnamentData } from '../types';
import { COLORS } from '../constants';

interface OrnamentsProps {
  data: OrnamentData[];
  state: TreeState;
}

const Ornaments: React.FC<OrnamentsProps> = ({ data, state }) => {
  const ballsRef = useRef<THREE.InstancedMesh>(null);
  const giftsRef = useRef<THREE.InstancedMesh>(null);
  const lightsRef = useRef<THREE.InstancedMesh>(null);

  const { balls, gifts, lights } = useMemo(() => {
    return {
      balls: data.filter(d => d.type === 'BALL'),
      gifts: data.filter(d => d.type === 'GIFT'),
      lights: data.filter(d => d.type === 'LIGHT')
    };
  }, [data]);

  const updateInstances = (
    mesh: THREE.InstancedMesh, 
    items: OrnamentData[], 
    currentState: TreeState
  ) => {
    const tempMatrix = new THREE.Matrix4();
    const tempPos = new THREE.Vector3();
    const tempScale = new THREE.Vector3(1, 1, 1);
    const tempRot = new THREE.Quaternion();
    
    items.forEach((item, i) => {
      mesh.getMatrixAt(i, tempMatrix);
      tempMatrix.decompose(tempPos, tempRot, tempScale);

      const targetPosArr = currentState === TreeState.FORMED ? item.targetPosition : item.chaosPosition;
      const targetVec = new THREE.Vector3(...targetPosArr);
      
      // Use item weight to influence lerp speed
      tempPos.lerp(targetVec, item.weight);

      // Add rotation for gifts
      if (item.type === 'GIFT') {
          const rotationSpeed = (1 - item.weight) * 0.1;
          const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rotationSpeed, 0));
          tempRot.multiply(q);
      }

      tempMatrix.compose(tempPos, tempRot, tempScale);
      mesh.setMatrixAt(i, tempMatrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  useFrame(() => {
    if (ballsRef.current) updateInstances(ballsRef.current, balls, state);
    if (giftsRef.current) updateInstances(giftsRef.current, gifts, state);
    if (lightsRef.current) updateInstances(lightsRef.current, lights, state);
  });

  return (
    <>
      <instancedMesh ref={ballsRef} args={[undefined, undefined, balls.length]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial metalness={1} roughness={0.1} />
        {balls.map((item, i) => (
           <primitive key={item.id} object={new THREE.Object3D()} attach="dummy" />
        ))}
      </instancedMesh>

      <instancedMesh ref={giftsRef} args={[undefined, undefined, gifts.length]} castShadow>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color={COLORS.RED_LUXURY} roughness={0.4} metalness={0.2} />
      </instancedMesh>

      <instancedMesh ref={lightsRef} args={[undefined, undefined, lights.length]}>
        <dodecahedronGeometry args={[0.1, 0]} />
        <meshStandardMaterial 
          emissive={COLORS.GOLD_BRIGHT} 
          emissiveIntensity={4} 
          color={COLORS.GOLD_BRIGHT}
        />
      </instancedMesh>
    </>
  );
};

export default Ornaments;
