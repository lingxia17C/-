
import React from 'react';
import { EffectComposer, Bloom, Vignette, Noise, ChromaticAberration } from '@react-three/postprocessing';
import { Vector2 } from 'three';

const PostProcessing: React.FC = () => {
  return (
    <EffectComposer disableNormalPass>
      <Bloom 
        intensity={1.2} 
        luminanceThreshold={0.8} 
        luminanceSmoothing={0.1} 
        height={300} 
      />
      <ChromaticAberration 
        offset={new Vector2(0.0005, 0.0005)}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette 
        offset={0.5} 
        darkness={0.7} 
        eskil={false} 
      />
      <Noise opacity={0.02} />
    </EffectComposer>
  );
};

export default PostProcessing;
