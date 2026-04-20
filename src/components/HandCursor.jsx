import React, { useRef, useEffect, useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { motion } from 'framer-motion';

const SPARKLE_COLORS = ['#ffe66d', '#ff6b6b', '#48dbfb', '#ff9ff3', '#1dd1a1'];

export const HandCursor = () => {
  const { pointerPosition, pointerActive } = useGameStore();
  const [sparkles, setSparkles] = useState([]);
  const lastPos = useRef({ x: 0, y: 0 });
  const sparkleId = useRef(0);

  useEffect(() => {
    if (!pointerActive || pointerPosition.x < 0) return;

    const dx = pointerPosition.x - lastPos.current.x;
    const dy = pointerPosition.y - lastPos.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Only spawn sparkles when moving enough
    if (dist > 12) {
      lastPos.current = { x: pointerPosition.x, y: pointerPosition.y };
      const id = sparkleId.current++;
      const angle = Math.random() * Math.PI * 2;
      const speed = 20 + Math.random() * 30;

      setSparkles(prev => {
        const next = [...prev, {
          id,
          x: pointerPosition.x,
          y: pointerPosition.y,
          dx: Math.cos(angle) * speed,
          dy: Math.sin(angle) * speed,
          color: SPARKLE_COLORS[id % SPARKLE_COLORS.length]
        }];
        // Keep max 15 sparkles
        return next.slice(-15);
      });

      // Auto-remove after animation
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== id));
      }, 800);
    }
  }, [pointerPosition, pointerActive]);

  if (!pointerActive || pointerPosition.x < 0) return null;

  return (
    <>
      {/* Sparkle trail particles */}
      {sparkles.map(s => (
        <div
          key={s.id}
          className="sparkle-particle"
          style={{
            left: s.x - 3,
            top: s.y - 3,
            backgroundColor: s.color,
            boxShadow: `0 0 8px ${s.color}`,
            '--dx': `${s.dx}px`,
            '--dy': `${s.dy}px`,
          }}
        />
      ))}

      {/* Outer ring */}
      <div
        className="hand-cursor-ring"
        style={{
          left: pointerPosition.x - 25,
          top: pointerPosition.y - 25,
        }}
      />

      {/* Main cursor dot */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #fff 0%, #ffe66d 60%, rgba(255,230,109,0) 100%)',
          border: '2px solid rgba(255, 255, 255, 0.9)',
          boxShadow: '0 0 20px rgba(255, 230, 109, 0.8), 0 0 40px rgba(255, 230, 109, 0.4)',
          pointerEvents: 'none',
          zIndex: 9999,
          x: pointerPosition.x - 12,
          y: pointerPosition.y - 12,
        }}
        initial={false}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
    </>
  );
};
