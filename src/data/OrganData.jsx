import React from 'react';

export const calculatePoseMetrics = (pose, windowWidth, windowHeight, videoSize) => {
  if (!pose || pose.length < 32) return null;
  
  const vidW = videoSize?.width || 1280;
  const vidH = videoSize?.height || 720;
  
  // objectFit: cover scaling logic
  const scale = Math.max(windowWidth / vidW, windowHeight / vidH);
  const renderWidth = vidW * scale;
  const renderHeight = vidH * scale;
  const offsetX = (windowWidth - renderWidth) / 2;
  const offsetY = (windowHeight - renderHeight) / 2;

  const px = (landmark) => ({
    x: offsetX + landmark.x * renderWidth,
    y: offsetY + landmark.y * renderHeight
  });

  const nose = px(pose[0]);
  const leftEar = px(pose[7]);
  const rightEar = px(pose[8]);
  
  const leftShoulder = px(pose[11]);
  const rightShoulder = px(pose[12]);
  const leftHip = px(pose[23]);
  const rightHip = px(pose[24]);

  const shoulderCenter = {
    x: (leftShoulder.x + rightShoulder.x) / 2,
    y: (leftShoulder.y + rightShoulder.y) / 2
  };

  const hipCenter = {
    x: (leftHip.x + rightHip.x) / 2,
    y: (leftHip.y + rightHip.y) / 2
  };

  // leftShoulder is on the left side of screen, rightShoulder is on right
  const shoulderWidth = Math.abs(rightShoulder.x - leftShoulder.x) || 100;
  const torsoHeight = Math.abs(hipCenter.y - shoulderCenter.y) || 200;
  const headWidth = Math.abs(rightEar.x - leftEar.x) || 80;

  return { nose, leftEar, rightEar, leftShoulder, rightShoulder, leftHip, rightHip, shoulderCenter, hipCenter, shoulderWidth, torsoHeight, headWidth };
};

export const organsData = [
  {
    id: 'brain',
    name: 'Brain',
    colorVar: 'var(--organ-brain)',
    function: 'It helps us think, learn, and feel.',
    layer: 3,
    getBounds: (metrics) => ({
      x: metrics.nose.x,
      y: metrics.nose.y - metrics.headWidth * 0.7,
      width: metrics.headWidth * 1.5,
      height: metrics.headWidth * 1.2
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-squish' : ''} style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="brainGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffb8f3" />
            <stop offset="100%" stopColor="#ff9ff3" />
          </radialGradient>
        </defs>
        {/* Left Hemisphere */}
        <path d="M50 15 C30 5, 5 25, 10 50 C15 75, 45 85, 50 80 Z" fill="url(#brainGrad)" stroke="#fff" strokeWidth="2" />
        {/* Right Hemisphere */}
        <path d="M50 15 C70 5, 95 25, 90 50 C85 75, 55 85, 50 80 Z" fill="url(#brainGrad)" stroke="#fff" strokeWidth="2" />
        {/* Squiggles */}
        <path d="M20 40 Q30 30 40 45 T25 60" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />
        <path d="M80 40 Q70 30 60 45 T75 60" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 25 Q50 35 60 25" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'lungs',
    name: 'Lungs',
    colorVar: 'var(--organ-lungs)',
    function: 'They help us breathe air in and out.',
    layer: 1,
    getBounds: (metrics) => ({
      x: metrics.shoulderCenter.x,
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.25,
      width: metrics.shoulderWidth * 0.8,
      height: metrics.torsoHeight * 0.4
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-breathe' : ''} style={{ overflow: 'visible', transformOrigin: 'center top' }}>
        <defs>
          <linearGradient id="lungGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#48dbfb" />
            <stop offset="100%" stopColor="#0abde3" />
          </linearGradient>
        </defs>
        {/* Trachea */}
        <path d="M46 5 L46 25 L54 25 L54 5 Z" fill="#c8d6e5" stroke="#fff" strokeWidth="2" />
        <path d="M46 25 L35 35 L40 40 L50 30 L60 40 L65 35 L54 25 Z" fill="#c8d6e5" />
        {/* Left Lung */}
        <path d="M45 30 C30 20, 5 35, 10 75 C15 100, 45 95, 45 75 Z" fill="url(#lungGrad)" stroke="#fff" strokeWidth="2" />
        {/* Right Lung */}
        <path d="M55 30 C70 20, 95 35, 90 75 C85 100, 55 95, 55 75 Z" fill="url(#lungGrad)" stroke="#fff" strokeWidth="2" />
        {/* Highlights */}
        <path d="M20 50 Q15 65 25 80" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
        <path d="M80 50 Q85 65 75 80" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'heart',
    name: 'Heart',
    colorVar: 'var(--organ-heart)',
    function: 'It pumps blood through our whole body.',
    layer: 2,
    getBounds: (metrics) => ({
      // Left chest
      x: metrics.shoulderCenter.x - (metrics.shoulderWidth * 0.15),
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.22,
      width: metrics.shoulderWidth * 0.25,
      height: metrics.shoulderWidth * 0.25
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-pump' : ''} style={{ overflow: 'visible', transformOrigin: 'center center' }}>
        <defs>
          <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9a9e" />
            <stop offset="100%" stopColor="#ff6b6b" />
          </linearGradient>
        </defs>
        {/* Vessels */}
        <path d="M45 30 L40 10 L55 10 L55 30 Z" fill="#ee5253" />
        <path d="M60 35 L75 15 L85 25 L65 45 Z" fill="#0abde3" />
        {/* Heart Main */}
        <path d="M50 85 C50 85, 10 55, 10 30 C10 15, 25 5, 40 15 C50 25, 50 25, 50 25 C50 25, 50 25, 60 15 C75 5, 90 15, 90 30 C90 55, 50 85, 50 85 Z" fill="url(#heartGrad)" stroke="#fff" strokeWidth="2" />
        {/* Highlight */}
        <path d="M25 30 Q20 45 40 60" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'liver',
    name: 'Liver',
    colorVar: 'var(--organ-liver)',
    function: 'It cleans our blood and helps digest food.',
    layer: 2,
    getBounds: (metrics) => ({
      // Right side
      x: metrics.shoulderCenter.x + (metrics.shoulderWidth * 0.15),
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.45,
      width: metrics.shoulderWidth * 0.45,
      height: metrics.torsoHeight * 0.22
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-float-slow' : ''} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="liverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffbe76" />
            <stop offset="100%" stopColor="#ff9f43" />
          </linearGradient>
        </defs>
        {/* Gallbladder peaking out */}
        <circle cx="35" cy="80" r="10" fill="#1dd1a1" />
        {/* Liver Main */}
        <path d="M10 50 C10 20, 60 10, 85 25 C100 35, 90 70, 70 80 C40 90, 10 70, 10 50 Z" fill="url(#liverGrad)" stroke="#fff" strokeWidth="2" />
        <path d="M25 35 Q45 25 70 40" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'stomach',
    name: 'Stomach',
    colorVar: 'var(--organ-stomach)',
    function: 'It mashes up the food we eat.',
    layer: 2,
    getBounds: (metrics) => ({
      // Left side
      x: metrics.shoulderCenter.x - (metrics.shoulderWidth * 0.18),
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.52,
      width: metrics.shoulderWidth * 0.35,
      height: metrics.torsoHeight * 0.2
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-churn' : ''} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="stomachGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#feca57" />
          </linearGradient>
        </defs>
        <path d="M70 10 C80 10, 90 30, 85 50 C75 80, 20 90, 10 70 C0 50, 15 40, 30 50 C45 60, 60 50, 60 30 C60 15, 70 10, 70 10 Z" fill="url(#stomachGrad)" stroke="#fff" strokeWidth="2" />
        <path d="M75 30 Q75 50 35 65" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'kidneys',
    name: 'Kidneys',
    colorVar: 'var(--organ-kidneys)',
    function: 'They filter waste out of our blood to make urine.',
    layer: 1,
    getBounds: (metrics) => ({
      x: metrics.shoulderCenter.x,
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.55,
      width: metrics.shoulderWidth * 0.5,
      height: metrics.torsoHeight * 0.18
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-float-slow' : ''} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="kidneyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d9a7c7" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
        {/* Left Kidney */}
        <path d="M30 10 C10 10, 0 40, 15 70 C30 100, 50 70, 40 50 C35 40, 35 30, 45 20 C45 15, 40 10, 30 10 Z" fill="url(#kidneyGrad)" stroke="#fff" strokeWidth="2" />
        {/* Right Kidney */}
        <path d="M70 10 C90 10, 100 40, 85 70 C70 100, 50 70, 60 50 C65 40, 65 30, 55 20 C55 15, 60 10, 70 10 Z" fill="url(#kidneyGrad)" stroke="#fff" strokeWidth="2" />
      </svg>
    )
  },
  {
    id: 'pancreas',
    name: 'Pancreas',
    colorVar: 'var(--organ-pancreas)',
    function: 'It makes juices to digest food and controls sugar.',
    layer: 1, // Behind stomach
    getBounds: (metrics) => ({
      x: metrics.shoulderCenter.x,
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.58,
      width: metrics.shoulderWidth * 0.35,
      height: metrics.torsoHeight * 0.1
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-squish' : ''} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="pancreasGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f9ca24" />
            <stop offset="100%" stopColor="#f0932b" />
          </linearGradient>
        </defs>
        <path d="M10 40 C30 20, 60 30, 85 20 C95 15, 95 35, 85 45 C60 60, 30 60, 10 60 C0 60, 0 50, 10 40 Z" fill="url(#pancreasGrad)" stroke="#fff" strokeWidth="2" />
        {/* Texture */}
        <circle cx="25" cy="45" r="3" fill="rgba(255,255,255,0.5)" />
        <circle cx="45" cy="48" r="4" fill="rgba(255,255,255,0.5)" />
        <circle cx="65" cy="40" r="3" fill="rgba(255,255,255,0.5)" />
      </svg>
    )
  },
  {
    id: 'small_intestine',
    name: 'Small Intestine',
    colorVar: 'var(--organ-small-intestine)',
    function: 'It absorbs all the good nutrients from our food.',
    layer: 2,
    getBounds: (metrics) => ({
      x: metrics.shoulderCenter.x,
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.72,
      width: metrics.shoulderWidth * 0.45,
      height: metrics.torsoHeight * 0.25
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-churn' : ''} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="smallIntestineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#55efc4" />
            <stop offset="100%" stopColor="#1dd1a1" />
          </linearGradient>
        </defs>
        <path d="M20 20 Q50 0 80 20 T80 50 T20 50 T20 80 T80 80" fill="none" stroke="url(#smallIntestineGrad)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 20 Q50 0 80 20 T80 50 T20 50 T20 80 T80 80" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5, 10" />
      </svg>
    )
  },
  {
    id: 'large_intestine',
    name: 'Large Intestine',
    colorVar: 'var(--organ-large-intestine)',
    function: 'It takes water out of the leftover food.',
    layer: 1,
    getBounds: (metrics) => ({
      x: metrics.shoulderCenter.x,
      y: metrics.shoulderCenter.y + metrics.torsoHeight * 0.72,
      width: metrics.shoulderWidth * 0.6,
      height: metrics.torsoHeight * 0.32
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-float-slow' : ''} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="largeIntestineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a29bfe" />
            <stop offset="100%" stopColor="#5f27cd" />
          </linearGradient>
        </defs>
        <path d="M20 80 L20 30 Q20 10 50 10 Q80 10 80 30 L80 80" fill="none" stroke="url(#largeIntestineGrad)" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        {/* Bulges */}
        <circle cx="20" cy="30" r="12" fill="url(#largeIntestineGrad)" />
        <circle cx="35" cy="15" r="12" fill="url(#largeIntestineGrad)" />
        <circle cx="65" cy="15" r="12" fill="url(#largeIntestineGrad)" />
        <circle cx="80" cy="30" r="12" fill="url(#largeIntestineGrad)" />
        <circle cx="80" cy="55" r="12" fill="url(#largeIntestineGrad)" />
        <circle cx="20" cy="55" r="12" fill="url(#largeIntestineGrad)" />
        <path d="M20 80 L20 30 Q20 10 50 10 Q80 10 80 30 L80 80" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 'bladder',
    name: 'Bladder',
    colorVar: 'var(--organ-bladder)',
    function: 'It holds our pee until we go to the bathroom.',
    layer: 2,
    getBounds: (metrics) => ({
      x: metrics.hipCenter.x,
      y: metrics.hipCenter.y + metrics.torsoHeight * 0.05,
      width: metrics.shoulderWidth * 0.25,
      height: metrics.shoulderWidth * 0.25
    }),
    renderSVG: (isDiscovered) => (
      <svg viewBox="0 0 100 100" className={isDiscovered ? 'animate-breathe' : ''} style={{ overflow: 'visible', transformOrigin: 'center bottom' }}>
        <defs>
          <linearGradient id="bladderGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffb8f3" />
            <stop offset="100%" stopColor="#f368e0" />
          </linearGradient>
        </defs>
        <path d="M50 15 C80 20, 90 60, 65 90 C55 100, 45 100, 35 90 C10 60, 20 20, 50 15 Z" fill="url(#bladderGrad)" stroke="#fff" strokeWidth="2" />
        <path d="M35 40 Q25 60 40 75" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
  }
];
