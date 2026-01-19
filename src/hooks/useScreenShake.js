// useScreenShake hook - triggers screen shake effect
// Intensity scales with combo size

import { useEffect, useState, useRef } from 'react';

export const useScreenShake = () => {
  const [shakeIntensity, setShakeIntensity] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [shakeOffset, setShakeOffset] = useState({ x: 0, y: 0, rotation: 0 });
  const animationFrameRef = useRef(null);
  const startTimeRef = useRef(0);

  const triggerShake = (intensity = 1) => {
    // Intensity: 1-5 based on lines cleared
    const clampedIntensity = Math.min(Math.max(intensity, 0), 5);
    setShakeIntensity(clampedIntensity);
    setIsShaking(true);
    startTimeRef.current = Date.now();

    // Duration scales with intensity (200ms - 500ms)
    const duration = 200 + (clampedIntensity * 60);

    // Animate shake
    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const progress = elapsed / duration;

      if (progress < 1) {
        // Decay intensity over time
        const currentIntensity = clampedIntensity * (1 - progress);
        const maxDistance = currentIntensity * 3;

        setShakeOffset({
          x: (Math.random() - 0.5) * maxDistance * 2,
          y: (Math.random() - 0.5) * maxDistance * 2,
          rotation: (Math.random() - 0.5) * currentIntensity * 0.5,
        });

        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsShaking(false);
        setShakeIntensity(0);
        setShakeOffset({ x: 0, y: 0, rotation: 0 });
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return { isShaking, shakeIntensity, shakeOffset, triggerShake };
};

// Generate shake transform CSS based on current offset
export const getShakeTransform = (shakeOffset) => {
  if (!shakeOffset || (shakeOffset.x === 0 && shakeOffset.y === 0 && shakeOffset.rotation === 0)) {
    return '';
  }

  return `translate(${shakeOffset.x}px, ${shakeOffset.y}px) rotate(${shakeOffset.rotation}deg)`;
};
