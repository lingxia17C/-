
import React from 'react';
import { TreeState } from '../types';

interface OverlayProps {
  state: TreeState;
  onToggle: () => void;
}

const Overlay: React.FC<OverlayProps> = ({ state, onToggle }) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 md:p-12 z-10">
      {/* Header */}
      <header className="flex justify-between items-start">
        <div className="border-l-4 border-amber-500 pl-4">
          <h1 className="text-4xl md:text-6xl text-amber-500 font-bold tracking-tighter uppercase leading-none">
            Grand Luxury
          </h1>
          <h2 className="text-xl md:text-2xl text-white font-light tracking-[0.2em] uppercase opacity-80">
            Interactive Christmas
          </h2>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-amber-400 font-semibold tracking-widest text-sm">EST. 2024</p>
          <p className="text-white opacity-50 text-xs">COLLECTION N° 01</p>
        </div>
      </header>

      {/* Main Action Area */}
      <div className="flex flex-col items-center gap-6">
        <div className="bg-black/40 backdrop-blur-md p-6 rounded-sm border border-amber-500/30 flex flex-col items-center max-w-sm pointer-events-auto">
          <p className="text-white text-center text-sm mb-4 font-light leading-relaxed">
            Experience the divine transformation from <span className="text-amber-500 font-semibold">Chaotic Particles</span> into the <span className="text-amber-500 font-semibold">Golden Evergreen</span>.
          </p>
          
          <button
            onClick={onToggle}
            className="group relative px-10 py-4 bg-amber-500 hover:bg-amber-400 transition-all duration-300 rounded-sm shadow-[0_0_20px_rgba(245,158,11,0.4)] overflow-hidden"
          >
            <span className="relative z-10 text-emerald-950 font-bold uppercase tracking-widest text-sm">
              {state === TreeState.FORMED ? 'Disperse into Chaos' : 'Form the Grand Tree'}
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
      </div>

      {/* Footer / Stats */}
      <footer className="flex justify-between items-end border-t border-white/10 pt-6">
        <div className="flex gap-12 text-[10px] text-white/40 tracking-[0.3em] uppercase">
          <div>
            <span className="block text-white/60 mb-1">Status</span>
            <span className={state === TreeState.FORMED ? 'text-green-500' : 'text-amber-500'}>
              {state}
            </span>
          </div>
          <div>
            <span className="block text-white/60 mb-1">Materials</span>
            <span className="text-white">Gold • Emerald</span>
          </div>
        </div>
        
        <div className="text-right pointer-events-auto">
          <a href="#" className="text-white/40 hover:text-amber-500 transition-colors text-xs tracking-widest uppercase">
            Designed for Excellence
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Overlay;
