
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TreeState, FoliageData } from '../types';

interface FoliageProps {
  data: FoliageData;
  state: TreeState;
}

const Foliage: React.FC<FoliageProps> = ({ data, state }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uProgress: { value: state === TreeState.FORMED ? 1.0 : 0.0 },
    uColorEmerald: { value: new THREE.Color('#004d40') },
    uColorGold: { value: new THREE.Color('#D4AF37') }
  }), []);

  useFrame((stateContext) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = stateContext.clock.getElapsedTime();
      const targetProgress = state === TreeState.FORMED ? 1.0 : 0.0;
      materialRef.current.uniforms.uProgress.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uProgress.value,
        targetProgress,
        0.02
      );
    }
  });

  const vertexShader = `
    uniform float uTime;
    uniform float uProgress;
    attribute vec3 targetPosition;
    attribute float size;
    attribute vec3 color;
    varying vec3 vColor;

    void main() {
      vColor = color;
      
      // Dual position lerp
      vec3 mixedPosition = mix(position, targetPosition, uProgress);
      
      // Add subtle noise/floating motion
      mixedPosition.x += sin(uTime * 0.5 + mixedPosition.y) * 0.1 * (1.0 - uProgress);
      mixedPosition.z += cos(uTime * 0.5 + mixedPosition.x) * 0.1 * (1.0 - uProgress);

      vec4 mvPosition = modelViewMatrix * vec4(mixedPosition, 1.0);
      gl_PointSize = size * (300.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `;

  const fragmentShader = `
    varying vec3 vColor;
    void main() {
      // Circle shape
      float strength = distance(gl_PointCoord, vec2(0.5));
      strength = 1.0 - step(0.5, strength);
      
      if (strength < 0.1) discard;
      
      gl_FragColor = vec4(vColor, strength);
    }
  `;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={data.chaosPositions.length / 3}
          array={data.chaosPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-targetPosition"
          count={data.targetPositions.length / 3}
          array={data.targetPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={data.sizes.length}
          array={data.sizes}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-color"
          count={data.colors.length / 3}
          array={data.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default Foliage;
