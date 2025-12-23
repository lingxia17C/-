
export enum TreeState {
  CHAOS = 'CHAOS',
  FORMED = 'FORMED'
}

export interface OrnamentData {
  id: number;
  chaosPosition: [number, number, number];
  targetPosition: [number, number, number];
  type: 'BALL' | 'GIFT' | 'LIGHT';
  color: string;
  weight: number; // For physics-like lerp delay/momentum
}

export interface FoliageData {
  chaosPositions: Float32Array;
  targetPositions: Float32Array;
  sizes: Float32Array;
  colors: Float32Array;
}
