import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const PARTICLE_COLORS = ['#ff6b6b', '#48dbfb', '#feca57', '#ff9ff3', '#1dd1a1', '#c084fc', '#ff9f43'];

export const WelcomeScreen = ({ onStart }) => {
  // Generate floating particles once
  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 4 + Math.random() * 10,
      duration: 6 + Math.random() * 8,
      delay: Math.random() * 6,
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length]
    })), []
  );

  return (
    <motion.div
      className="welcome-screen"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Floating particles background */}
      <div className="welcome-particles">
        {particles.map(p => (
          <div
            key={p.id}
            className="welcome-particle"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`
            }}
          />
        ))}
      </div>

      {/* Animated body silhouette */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        style={{ marginBottom: 30, position: 'relative' }}
      >
        <svg width="120" height="160" viewBox="0 0 120 160" style={{ filter: 'drop-shadow(0 0 20px rgba(255,107,107,0.4))' }}>
          {/* Body silhouette */}
          <circle cx="60" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <path d="M60 40 L60 100" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <path d="M30 65 L60 55 L90 65" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <path d="M60 100 L40 150" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <path d="M60 100 L80 150" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />

          {/* Glowing heart */}
          <motion.path
            d="M55 60 C55 55 48 55 48 60 C48 65 55 72 55 72 C55 72 62 65 62 60 C62 55 55 55 55 60 Z"
            fill="#ff6b6b"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ transformOrigin: '55px 63px' }}
          />

          {/* Glowing brain */}
          <motion.circle
            cx="60" cy="22" r="8"
            fill="#ff9ff3"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      </motion.div>

      {/* Title */}
      <motion.h1
        className="welcome-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Gugglu Scientist
      </motion.h1>

      <motion.p
        className="welcome-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Discover the magic inside your body ✨
      </motion.p>

      {/* Start Button */}
      <motion.button
        className="welcome-button"
        onClick={onStart}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span style={{ fontSize: '1.6rem' }}>🔬</span>
        Start Exploring
      </motion.button>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          marginTop: 40,
          display: 'flex',
          gap: 40,
          color: 'rgba(255,255,255,0.5)',
          fontFamily: "'Nunito', sans-serif",
          fontSize: '0.85rem'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '1.5rem' }}>📸</span>
          Stand in front of camera
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '1.5rem' }}>☝️</span>
          Point with your finger
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '1.5rem' }}>🧠</span>
          Discover all 10 organs
        </div>
      </motion.div>
    </motion.div>
  );
};
