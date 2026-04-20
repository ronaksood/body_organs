import { create } from 'zustand';

export const useGameStore = create((set) => ({
  mode: 'welcome', // 'welcome', 'discovery', 'complete'
  score: 0,
  streak: 0,
  
  poseData: null,
  videoSize: { width: 1280, height: 720 },
  pointerActive: false,
  pointerPosition: { x: 0, y: 0 },
  
  companionMessage: "Hi! I'm Bodhi! Let's explore your amazing body together!",
  companionEmotion: 'happy',
  
  currentDiscoveryIndex: 0,
  discoveredOrgans: [],

  setMode: (mode) => set({ mode }),
  
  updatePose: (poseData, pointerPosition, videoSize) => set({ 
    poseData, 
    pointerPosition, 
    videoSize: videoSize || { width: 1280, height: 720 },
    pointerActive: true 
  }),
  
  setPoseInactive: () => set({ 
    pointerActive: false, 
    poseData: null 
  }),
  
  setCompanion: (message, emotion = 'happy') => set({ 
    companionMessage: message, 
    companionEmotion: emotion 
  }),
  
  addScore: (points) => set((state) => ({ 
    score: state.score + points, 
    streak: state.streak + 1 
  })),
  
  resetStreak: () => set({ streak: 0 }),
  
  addDiscoveredOrgan: (organId) => set((state) => {
    if (state.discoveredOrgans.includes(organId)) return state;
    const newDiscovered = [...state.discoveredOrgans, organId];
    const newIndex = state.currentDiscoveryIndex + 1;
    
    // Check if all 10 organs are discovered
    if (newIndex >= 10) {
      return {
        discoveredOrgans: newDiscovered,
        currentDiscoveryIndex: newIndex,
        mode: 'complete'
      };
    }
    
    return { 
      discoveredOrgans: newDiscovered,
      currentDiscoveryIndex: newIndex
    };
  }),

  // Full reset for replaying the experience
  resetGame: () => set({
    mode: 'discovery',
    score: 0,
    streak: 0,
    currentDiscoveryIndex: 0,
    discoveredOrgans: [],
    companionMessage: "Let's go again! Point your finger to find the Brain!",
    companionEmotion: 'happy'
  })
}));
