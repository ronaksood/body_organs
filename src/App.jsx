import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { CameraView } from './components/CameraView';
import { HandCursor } from './components/HandCursor';
import { OrganManager } from './components/OrganManager';
import { AICompanion } from './components/AICompanion';
import { ProgressTracker } from './components/ProgressTracker';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CompletionScreen } from './components/CompletionScreen';
import { useGameStore } from './store/useGameStore';

function App() {
  const mode = useGameStore((state) => state.mode);
  const setMode = useGameStore((state) => state.setMode);
  const resetGame = useGameStore((state) => state.resetGame);

  const handleStart = () => {
    setMode('discovery');
  };

  const handleRestart = () => {
    resetGame();
  };

  return (
    <>
      {/* Welcome Screen */}
      <AnimatePresence>
        {mode === 'welcome' && (
          <WelcomeScreen onStart={handleStart} />
        )}
      </AnimatePresence>

      {/* Completion Screen */}
      <AnimatePresence>
        {mode === 'complete' && (
          <CompletionScreen onRestart={handleRestart} />
        )}
      </AnimatePresence>

      {/* Main Game — always mounted so camera stays warm */}
      {mode !== 'welcome' && (
        <>
          <CameraView />
          <OrganManager />
          <HandCursor />
          
          {/* HUD Overlay */}
          <div style={{ 
            position: 'absolute', 
            top: 0, left: 0, 
            width: '100vw', height: '100vh', 
            display: 'flex', 
            overflow: 'hidden', 
            pointerEvents: 'none', 
            zIndex: 100 
          }}>
            
            {/* Left Side: Companion */}
            <div style={{ 
              width: '280px',
              padding: '30px 20px', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'flex-end',
              paddingBottom: '40px'
            }}>
              <AICompanion />
            </div>
            
            {/* Center: Body area — empty */}
            <div style={{ flex: 1 }} />
            
            {/* Right Side: Progress Tracker */}
            <div style={{ 
              width: '240px',
              padding: '20px', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center',
              pointerEvents: 'auto'
            }}>
              <ProgressTracker />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default App;
