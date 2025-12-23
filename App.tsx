
import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import Experience from './components/Experience';
import Overlay from './components/Overlay';
import { TreeState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<TreeState>(TreeState.FORMED);

  const toggleState = () => {
    setState(prev => prev === TreeState.CHAOS ? TreeState.FORMED : TreeState.CHAOS);
  };

  return (
    <div className="w-full h-screen bg-[#011612] relative overflow-hidden">
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center text-amber-500 font-bold text-2xl uppercase tracking-widest">
          Loading Grandeur...
        </div>
      }>
        <Canvas shadows gl={{ antialias: false, powerPreference: 'high-performance' }}>
          <PerspectiveCamera makeDefault position={[0, 8, 25]} fov={45} />
          <color attach="background" args={['#011612']} />
          
          <Experience state={state} />
          
          <OrbitControls 
            enableDamping 
            dampingFactor={0.05} 
            minDistance={10} 
            maxDistance={50}
            target={[0, 5, 0]}
          />
          <Environment preset="night" />
        </Canvas>
      </Suspense>

      <Overlay state={state} onToggle={toggleState} />
    </div>
  );
};

export default App;
