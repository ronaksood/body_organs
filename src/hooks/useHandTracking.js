import { useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { useGameStore } from '../store/useGameStore';

export const useHandTracking = (videoRef) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const landmarkerRef = useRef(null);
  const requestRef = useRef();
  const updateHand = useGameStore((state) => state.updateHand);
  const setHandInactive = useGameStore((state) => state.setHandInactive);
  const lastVideoTime = useRef(-1);

  useEffect(() => {
    let active = true;

    const setupLandmarker = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
        );
        const landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numHands: 1,
        });

        if (active) {
          landmarkerRef.current = landmarker;
          setIsLoaded(true);
        }
      } catch (err) {
        console.error("Failed to load hand landmarker", err);
      }
    };

    setupLandmarker();

    return () => {
      active = false;
      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      setHandInactive();
    };
  }, []);

  const detectHands = () => {
    if (!videoRef.current || !landmarkerRef.current || videoRef.current.readyState < 2) {
      requestRef.current = requestAnimationFrame(detectHands);
      return;
    }

    const startTimeMs = performance.now();
    let results = null;
    const videoElement = videoRef.current;
    
    if (videoElement.currentTime !== lastVideoTime.current) {
      results = landmarkerRef.current.detectForVideo(videoElement, startTimeMs);
      lastVideoTime.current = videoElement.currentTime;
    }

    if (results && results.landmarks && results.landmarks.length > 0) {
      const landmarks = results.landmarks[0];
      
      const indexTip = landmarks[8];
      const thumbTip = landmarks[4];

      // Assuming video is mirrored via CSS, MediaPipe coordinates x is left-to-right on the unmirrored image
      // To match the mirrored display, we need 1 - x
      const x = 1 - indexTip.x;
      const y = indexTip.y;

      const dx = thumbTip.x - indexTip.x;
      const dy = thumbTip.y - indexTip.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Pinch distance threshold (tuning may be required)
      const isPinching = distance < 0.06;

      updateHand({ x: x * window.innerWidth, y: y * window.innerHeight }, isPinching);
    } else {
      setHandInactive();
    }

    requestRef.current = requestAnimationFrame(detectHands);
  };

  useEffect(() => {
    if (isLoaded) {
      requestRef.current = requestAnimationFrame(detectHands);
    }
  }, [isLoaded]);

  return { isLoaded };
};
