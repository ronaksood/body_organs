import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { motion, AnimatePresence } from 'framer-motion';

export const AICompanion = () => {
  const { companionMessage, companionEmotion } = useGameStore();

  const emotionConfig = {
    happy:     { color: '#ff6b6b', eyeScale: 1, mouthType: 'smile', bgGlow: 'rgba(255,107,107,0.3)' },
    talking:   { color: '#4ecdc4', eyeScale: 1, mouthType: 'talk', bgGlow: 'rgba(78,205,196,0.3)' },
    celebrate: { color: '#feca57', eyeScale: 1.2, mouthType: 'cheer', bgGlow: 'rgba(254,202,87,0.4)' },
    hint:      { color: '#60a5fa', eyeScale: 0.9, mouthType: 'think', bgGlow: 'rgba(96,165,250,0.3)' }
  };

  const config = emotionConfig[companionEmotion] || emotionConfig.happy;

  return (
    <div className="companion-container">
      
      {/* Name tag */}
      <div className="companion-name-tag">✨ BODHI ✨</div>

      {/* Companion Avatar */}
      <motion.div
        style={{
          width: 100,
          height: 100,
          borderRadius: 50,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: `radial-gradient(circle, ${config.bgGlow}, rgba(255,255,255,0.08))`,
          border: `3px solid ${config.color}`,
          boxShadow: `0 0 30px ${config.bgGlow}, inset 0 0 20px rgba(255,255,255,0.05)`,
          position: 'relative',
          overflow: 'visible'
        }}
        animate={{
          y: [0, -8, 0],
          rotate: companionEmotion === 'celebrate' ? [0, -8, 8, -8, 8, 0] : 0,
          scale: companionEmotion === 'celebrate' ? [1, 1.1, 1] : 1
        }}
        transition={{
          y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 0.6 },
          scale: { duration: 0.4 }
        }}
      >
        {/* Celebrate sparkles */}
        {companionEmotion === 'celebrate' && (
          <>
            <motion.div
              style={{ position: 'absolute', top: -8, right: -8, fontSize: '1rem' }}
              animate={{ rotate: [0, 360], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >⭐</motion.div>
            <motion.div
              style={{ position: 'absolute', bottom: -5, left: -8, fontSize: '0.9rem' }}
              animate={{ rotate: [0, -360], scale: [1, 0.8, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >✨</motion.div>
          </>
        )}

        <svg width="70" height="70" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
          {/* Face base */}
          <circle cx="50" cy="50" r="42" fill="rgba(255,255,255,0.06)" />
          
          {/* Eyes */}
          <motion.g animate={{ scaleY: config.eyeScale }} style={{ transformOrigin: '50px 42px' }}>
            {/* Left eye */}
            <ellipse cx="35" cy="42" rx="7" ry="8" fill="white" />
            <motion.circle 
              cx="35" cy="43" r="4" fill={config.color}
              animate={{ cx: companionEmotion === 'hint' ? 32 : 35 }}
            />
            <circle cx="33" cy="40" r="2" fill="white" /> {/* Glint */}
            
            {/* Right eye */}
            <ellipse cx="65" cy="42" rx="7" ry="8" fill="white" />
            <motion.circle 
              cx="65" cy="43" r="4" fill={config.color}
              animate={{ cx: companionEmotion === 'hint' ? 62 : 65 }}
            />
            <circle cx="63" cy="40" r="2" fill="white" /> {/* Glint */}
          </motion.g>

          {/* Cheek blush */}
          <circle cx="22" cy="55" r="6" fill="rgba(255,150,150,0.3)" />
          <circle cx="78" cy="55" r="6" fill="rgba(255,150,150,0.3)" />
          
          {/* Mouth */}
          {config.mouthType === 'smile' && (
            <path d="M 32 62 Q 50 80 68 62" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
          )}
          {config.mouthType === 'talk' && (
            <motion.ellipse 
              cx="50" cy="67" rx="12" ry="8" fill="white"
              animate={{ ry: [8, 5, 10, 6, 8] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          )}
          {config.mouthType === 'cheer' && (
            <>
              <path d="M 30 60 Q 50 82 70 60" fill="white" stroke="white" strokeWidth="2" />
              <path d="M 30 60 Q 50 55 70 60" fill="none" stroke="white" strokeWidth="2" />
            </>
          )}
          {config.mouthType === 'think' && (
            <circle cx="55" cy="67" r="5" fill="white" />
          )}
        </svg>
      </motion.div>

      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={companionMessage}
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: -10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          style={{
            padding: '16px 24px',
            maxWidth: '300px',
            textAlign: 'center',
            fontSize: '1.05rem',
            fontWeight: 700,
            fontFamily: "'Nunito', sans-serif",
            color: 'white',
            position: 'relative',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderRadius: '20px',
            border: `1px solid rgba(255,255,255,0.2)`,
            boxShadow: `0 4px 24px rgba(0,0,0,0.2)`
          }}
        >
          {/* Tail */}
          <div style={{
            position: 'absolute',
            top: -10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '10px solid transparent',
            borderRight: '10px solid transparent',
            borderBottom: '10px solid rgba(255,255,255,0.1)',
          }} />
          {companionMessage}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
