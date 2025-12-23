
import React from 'react';
import Tree from './Tree';
import { TreeState } from '../types';
import PostProcessing from './PostProcessing';
import { Float, Stars, ContactShadows } from '@react-three/drei';

interface ExperienceProps {
  state: TreeState;
}

const Experience: React.FC<ExperienceProps> = ({ state }) => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#FFD700" />
      <spotLight 
        position={[0, 20, 0]} 
        angle={0.5} 
        penumbra={1} 
        intensity={2} 
        castShadow 
        color="#D4AF37"
      />

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <Tree state={state} />
      </Float>

      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <ContactShadows 
        opacity={0.4} 
        scale={20} 
        blur={2} 
        far={10} 
        resolution={256} 
        color="#000000" 
      />

      <PostProcessing />
    </>
  );
};

export default Experience;
