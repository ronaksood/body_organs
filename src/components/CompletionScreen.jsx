import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { organsData } from '../data/OrganData.jsx';

const ORGAN_EMOJIS = {
  brain: '🧠', lungs: '🫁', heart: '❤️', liver: '🟠', stomach: '🟡',
  kidneys: '🟣', pancreas: '🔶', small_intestine: '🟢', large_intestine: '🟣', bladder: '🩷'
};

export const CompletionScreen = ({ onRestart }) => {
  useEffect(() => {
    // Epic celebration fireworks
    const duration = 5000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#ff6b6b', '#48dbfb', '#feca57', '#ff9ff3', '#1dd1a1']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#ff6b6b', '#48dbfb', '#feca57', '#ff9ff3', '#1dd1a1']
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Big burst
    setTimeout(() => {
      confetti({
        particleCount: 200,
        spread: 120,
        origin: { x: 0.5, y: 0.4 },
        colors: ['#ff6b6b', '#48dbfb', '#feca57', '#ff9ff3', '#1dd1a1', '#c084fc']
      });
    }, 500);

    // Speech
    const utterance = new SpeechSynthesisUtterance(
      "Amazing! You discovered all the organs inside your body! You are a real body explorer!"
    );
    utterance.rate = 0.9;
    utterance.pitch = 1.3;
    window.speechSynthesis.speak(utterance);
  }, []);

  return (
    <motion.div
      className="completion-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Trophy */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.3 }}
        style={{ fontSize: '5rem', marginBottom: 20 }}
      >
        🏆
      </motion.div>

      <motion.h1
        className="completion-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Body Explorer Complete!
      </motion.h1>

      <motion.p
        className="completion-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        You discovered all 10 organs! You're a real anatomy hero! 🌟
      </motion.p>

      {/* All organ badges */}
      <motion.div
        className="completion-organs-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        {organsData.map((organ, i) => (
          <motion.div
            key={organ.id}
            className="completion-organ-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.0 + i * 0.1, type: 'spring', stiffness: 300 }}
          >
            <span style={{ fontSize: '1.5rem' }}>{ORGAN_EMOJIS[organ.id] || '🫀'}</span>
            {organ.name}
          </motion.div>
        ))}
      </motion.div>

      {/* Restart Button */}
      <motion.button
        className="welcome-button"
        onClick={onRestart}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ background: 'linear-gradient(135deg, #4ecdc4, #48dbfb)' }}
      >
        <span style={{ fontSize: '1.4rem' }}>🔄</span>
        Explore Again
      </motion.button>
    </motion.div>
  );
};
