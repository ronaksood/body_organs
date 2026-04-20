import React, { useMemo } from 'react';
import { useGameStore } from '../store/useGameStore';
import { organsData, calculatePoseMetrics } from '../data/OrganData.jsx';
import { Organ } from './organs/Organ';

export const OrganManager = () => {
  const { poseData, currentDiscoveryIndex, videoSize } = useGameStore();

  const metrics = useMemo(() => {
    return calculatePoseMetrics(poseData, window.innerWidth, window.innerHeight, videoSize);
  }, [poseData, videoSize]);

  if (!metrics) return null; // No body detected!

  // Reveal organs sequentially up to the current discovery index
  const visibleOrgans = organsData.slice(0, currentDiscoveryIndex + 1);
  const sortedOrgans = [...visibleOrgans].sort((a, b) => a.layer - b.layer);

  return (
    <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10
    }}>
      {sortedOrgans.map((organ) => {
        // Evaluate if this organ is currently the active "target" to be pointed at by the child
        const isTarget = organsData.indexOf(organ) === currentDiscoveryIndex;
        
        return (
          <Organ 
              key={organ.id} 
              data={organ} 
              metrics={metrics} 
              isTarget={isTarget}
          />
        );
      })}
    </div>
  );
};
