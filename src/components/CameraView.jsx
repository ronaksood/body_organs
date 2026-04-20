import React, { useRef, useEffect } from 'react';
import { usePoseTracking } from '../hooks/usePoseTracking';

export const CameraView = () => {
  const videoRef = useRef(null);
  const { isLoaded } = usePoseTracking(videoRef);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user'
          }
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    };

    startCamera();
  }, []);

  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: -1,
      overflow: 'hidden',
      backgroundColor: '#000'
    }}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          transform: 'scaleX(-1)', // Mirror image
          opacity: 0.6 // Dimmed to make AR magic organs stand out
        }}
      />
      {!isLoaded && (
        <div className="glass-panel" style={{ 
          position: 'absolute', 
          top: 20, right: 20, 
          padding: '12px 24px', 
          color: 'var(--color-primary)',
          fontWeight: 'bold',
          animation: 'pulse 2s infinite'
        }}>
          ✨ Loading Magic Mirror...
        </div>
      )}
    </div>
  );
};
