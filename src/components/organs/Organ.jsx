import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/useGameStore';
import confetti from 'canvas-confetti';

export const Organ = ({ data, metrics, isTarget }) => {
  const { mode, pointerPosition, setCompanion, addDiscoveredOrgan } = useGameStore();
  const [isDiscovered, setIsDiscovered] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const hasAnimatedIn = useRef(false);
  const discoveryTimeout = useRef(null);

  const bounds = data.getBounds(metrics);

  useEffect(() => {
    if (bounds && mode === 'discovery' && isTarget && pointerPosition.x > 0) {
      const pad = 50; 
      const hit = 
        pointerPosition.x > bounds.x - bounds.width / 2 - pad &&
        pointerPosition.x < bounds.x + bounds.width / 2 + pad &&
        pointerPosition.y > bounds.y - bounds.height / 2 - pad &&
        pointerPosition.y < bounds.y + bounds.height / 2 + pad;

      if (hit && !isDiscovered) {
        setIsDiscovered(true);
        setShowLabel(true);

        confetti({
          particleCount: 180,
          spread: 100,
          origin: { x: bounds.x / window.innerWidth, y: bounds.y / window.innerHeight },
          colors: ['#ff6b6b', '#48dbfb', '#feca57', '#ff9ff3', '#1dd1a1', '#ffffff']
        });

        // Secondary burst
        setTimeout(() => {
          confetti({
            particleCount: 60,
            spread: 120,
            origin: { x: bounds.x / window.innerWidth, y: bounds.y / window.innerHeight },
            colors: ['#c084fc', '#ff9f43', '#5f27cd']
          });
        }, 300);

        const audio = new Audio('https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3');
        audio.volume = 0.2;
        audio.play().catch(()=>{});

        setCompanion(`Wow! You found the ${data.name}! ${data.function}`, 'celebrate');
        
        window.speechSynthesis.cancel();
        const utterThis = new SpeechSynthesisUtterance(`You found the ${data.name}! ${data.function}`);
        utterThis.rate = 0.9;
        utterThis.pitch = 1.3;
        window.speechSynthesis.speak(utterThis);

        // Hide label and advance after learning time
        discoveryTimeout.current = setTimeout(() => {
          setShowLabel(false);
          setCompanion('Point your finger to find the next organ!', 'hint');
          addDiscoveredOrgan(data.id);
        }, 5000); 
      }
    }
  }, [pointerPosition, bounds, mode, isTarget, data, setCompanion, addDiscoveredOrgan, isDiscovered]);

  useEffect(() => {
    return () => {
      if (discoveryTimeout.current) clearTimeout(discoveryTimeout.current);
    };
  }, []);

  if (!bounds) return null;

  const shouldAnimateIn = !hasAnimatedIn.current;
  if (!hasAnimatedIn.current) {
    hasAnimatedIn.current = true;
  }

  const glowFilter = isTarget && !isDiscovered 
    ? 'drop-shadow(0 0 25px rgba(255,255,255,0.9)) drop-shadow(0 0 50px rgba(255,200,100,0.6))'
    : isDiscovered 
      ? 'drop-shadow(0 0 15px rgba(255,255,255,0.7)) drop-shadow(0 4px 12px rgba(0,0,0,0.3))'
      : 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))';

  // Determine label position (prefer right side, fallback left if near edge)
  const labelLeft = bounds.x + bounds.width / 2 + 15;
  const labelOnRight = labelLeft + 220 < window.innerWidth;

  return (
    <>
      <motion.div
        style={{
          position: 'absolute',
          top: bounds.y - bounds.height / 2,
          left: bounds.x - bounds.width / 2,
          width: bounds.width,
          height: bounds.height,
          zIndex: data.layer + (isTarget && !isDiscovered ? 10 : 0),
          filter: glowFilter,
          willChange: 'transform, filter'
        }}
        initial={shouldAnimateIn ? { scale: 0, opacity: 0, rotate: -15 } : false}
        animate={{
          scale: isTarget && !isDiscovered ? [1, 1.12, 1] : 1,
          opacity: 1,
          rotate: 0
        }}
        transition={{ 
          type: 'spring', 
          stiffness: 260, 
          damping: 18,
          scale: {
            repeat: isTarget && !isDiscovered ? Infinity : 0,
            duration: 1.2,
            ease: "easeInOut"
          }
        }}
      >
        {/* Sparkle ring for targeted organs */}
        {isTarget && !isDiscovered && (
          <div style={{
            position: 'absolute',
            inset: -14,
            borderRadius: '50%',
            border: '3px solid rgba(255,230,109,0.5)',
            animation: 'targetRing 2s ease-in-out infinite',
            pointerEvents: 'none'
          }} />
        )}

        {data.renderSVG(isDiscovered, isTarget)}
      </motion.div>

      {/* Floating organ label */}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            className="organ-label"
            initial={{ opacity: 0, x: labelOnRight ? -10 : 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              top: bounds.y - 20,
              left: labelOnRight 
                ? bounds.x + bounds.width / 2 + 15 
                : bounds.x - bounds.width / 2 - 235,
            }}
          >
            <div className="organ-label-name">✨ {data.name}</div>
            <div className="organ-label-fact">{data.function}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
