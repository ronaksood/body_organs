import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';
import { organsData } from '../data/OrganData.jsx';

const ORGAN_EMOJIS = {
  brain: '🧠', lungs: '🫁', heart: '❤️', liver: '🟠', stomach: '🟡',
  kidneys: '🟣', pancreas: '🔶', small_intestine: '🟢', large_intestine: '🟣', bladder: '🩷'
};

export const ProgressTracker = () => {
  const { currentDiscoveryIndex, discoveredOrgans } = useGameStore();

  return (
    <div className="progress-tracker glass-panel" style={{ pointerEvents: 'auto' }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: 12,
        fontFamily: "'Quicksand', sans-serif",
        fontWeight: 800,
        fontSize: '1rem',
        color: 'white',
        letterSpacing: '1px'
      }}>
        🔬 ORGANS
        <div style={{
          fontSize: '0.75rem',
          color: 'rgba(255,255,255,0.5)',
          fontWeight: 600,
          marginTop: 2
        }}>
          {currentDiscoveryIndex} / {organsData.length} discovered
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        width: '100%',
        height: 4,
        borderRadius: 2,
        background: 'rgba(255,255,255,0.1)',
        marginBottom: 14,
        overflow: 'hidden'
      }}>
        <motion.div
          style={{
            height: '100%',
            borderRadius: 2,
            background: 'linear-gradient(90deg, #4ecdc4, #48dbfb, #ff9ff3)',
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${(currentDiscoveryIndex / organsData.length) * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      {/* Organ list */}
      {organsData.map((organ, i) => {
        const isDiscovered = discoveredOrgans.includes(organ.id);
        const isActive = i === currentDiscoveryIndex;

        return (
          <motion.div
            key={organ.id}
            className={`progress-item ${isDiscovered ? 'discovered' : ''} ${isActive ? 'active' : ''}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="progress-dot" />
            <span style={{ fontSize: '0.9rem' }}>{ORGAN_EMOJIS[organ.id] || '🫀'}</span>
            <span>{organ.name}</span>
            {isDiscovered && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400 }}
                style={{ marginLeft: 'auto', fontSize: '0.8rem' }}
              >
                ✅
              </motion.span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
