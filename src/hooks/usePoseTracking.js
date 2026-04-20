import { useEffect, useRef, useState } from 'react';
import { FilesetResolver, PoseLandmarker } from '@mediapipe/tasks-vision';
import { useGameStore } from '../store/useGameStore';

// Smoothing factor: 0 = no smoothing (raw), 1 = frozen (never moves). 0.4 is a sweet spot.
const SMOOTHING = 0.4;

const lerp = (a, b, t) => a + (b - a) * t;

export const usePoseTracking = (videoRef) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const landmarkerRef = useRef(null);
  const requestRef = useRef();
  const updatePose = useGameStore((state) => state.updatePose);
  const setPoseInactive = useGameStore((state) => state.setPoseInactive);
  const lastVideoTime = useRef(-1);

  // Smoothing refs — persist across frames without re-renders
  const smoothedPointer = useRef({ x: -100, y: -100 });
  const lastGoodPoseTime = useRef(Date.now());
  const hasEverDetected = useRef(false);

  useEffect(() => {
    let active = true;

    const setupLandmarker = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
        );
        const landmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numPoses: 1,
        });

        if (active) {
          landmarkerRef.current = landmarker;
          setIsLoaded(true);
        }
      } catch (err) {
        console.error("Failed to load pose landmarker", err);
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
      setPoseInactive();
    };
  }, []);

  const detectPose = () => {
    if (!videoRef.current || !landmarkerRef.current || videoRef.current.readyState < 2) {
      requestRef.current = requestAnimationFrame(detectPose);
      return;
    }

    const startTimeMs = performance.now();
    const videoElement = videoRef.current;
    
    // Only run detection when we have a new video frame
    if (videoElement.currentTime === lastVideoTime.current) {
      // Video frame hasn't changed — just schedule next loop. 
      // Do NOT call setPoseInactive here — that was causing the flicker.
      requestRef.current = requestAnimationFrame(detectPose);
      return;
    }

    lastVideoTime.current = videoElement.currentTime;
    let results = null;
    
    try {
      results = landmarkerRef.current.detectForVideo(videoElement, startTimeMs);
    } catch (e) {
      // Detection can occasionally throw on GPU hiccups; just skip the frame
      requestRef.current = requestAnimationFrame(detectPose);
      return;
    }

    if (results && results.landmarks && results.landmarks.length > 0) {
      const landmarks = results.landmarks[0];
      const videoSize = { width: videoElement.videoWidth, height: videoElement.videoHeight };
      
      // Mirror X for the CSS scaleX(-1) on the video element
      const mappedLandmarks = landmarks.map(lm => ({
        x: (1 - lm.x),
        y: lm.y,
        z: lm.z,
        visibility: lm.visibility
      }));

      // --- Pointer from index finger ---
      const leftIndex = mappedLandmarks[19];
      const rightIndex = mappedLandmarks[20];
      
      let rawPointer = { x: -100, y: -100 };
      
      if (leftIndex.visibility > 0.5 || rightIndex.visibility > 0.5) {
        if (leftIndex.visibility > 0.5 && rightIndex.visibility > 0.5) {
          const active = leftIndex.y < rightIndex.y ? leftIndex : rightIndex;
          rawPointer = { x: active.x * window.innerWidth, y: active.y * window.innerHeight };
        } else if (leftIndex.visibility > 0.5) {
          rawPointer = { x: leftIndex.x * window.innerWidth, y: leftIndex.y * window.innerHeight };
        } else {
          rawPointer = { x: rightIndex.x * window.innerWidth, y: rightIndex.y * window.innerHeight };
        }
      }

      // --- Smooth the pointer to kill jitter ---
      const prev = smoothedPointer.current;
      if (prev.x < 0) {
        // First valid reading — snap immediately
        smoothedPointer.current = rawPointer;
      } else {
        smoothedPointer.current = {
          x: lerp(prev.x, rawPointer.x, 1 - SMOOTHING),
          y: lerp(prev.y, rawPointer.y, 1 - SMOOTHING)
        };
      }

      lastGoodPoseTime.current = Date.now();
      hasEverDetected.current = true;
      updatePose(mappedLandmarks, smoothedPointer.current, videoSize);

    } else {
      // No landmarks this frame. Only go inactive after a 2-second grace period
      // to handle momentary tracking drops (turning slightly, hand occlusion, etc.)
      const elapsed = Date.now() - lastGoodPoseTime.current;
      if (hasEverDetected.current && elapsed > 2000) {
        setPoseInactive();
        smoothedPointer.current = { x: -100, y: -100 };
      }
      // If within grace period, we just keep the last valid pose in the store — no flicker.
    }

    requestRef.current = requestAnimationFrame(detectPose);
  };

  useEffect(() => {
    if (isLoaded) {
      requestRef.current = requestAnimationFrame(detectPose);
    }
  }, [isLoaded]);

  return { isLoaded };
};
