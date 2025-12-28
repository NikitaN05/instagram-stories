import { useEffect, useRef } from 'react';

interface ProgressBarsProps {
  total: number;
  current: number;
  progress: number; // 0 to 100
  isPaused: boolean;
}

/**
 * Instagram-style progress bar segments at the top of story viewer
 * Each segment represents one story; current story animates over 5 seconds
 */
export function ProgressBars({ total, current, progress, isPaused }: ProgressBarsProps) {
  return (
    <div className="progress-bars" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
      {Array.from({ length: total }, (_, index) => (
        <div key={index} className="progress-segment">
          <div
            className={`progress-fill ${isPaused ? 'paused' : ''}`}
            style={{
              width: index < current 
                ? '100%' 
                : index === current 
                  ? `${progress}%` 
                  : '0%',
            }}
          />
        </div>
      ))}
    </div>
  );
}

interface UseProgressTimerProps {
  duration: number; // in milliseconds
  isPaused: boolean;
  onComplete: () => void;
  resetKey: number; // changes when we need to reset the timer
}

/**
 * Custom hook for smooth progress animation using requestAnimationFrame
 * Returns current progress percentage (0-100)
 */
export function useProgressTimer({
  duration,
  isPaused,
  onComplete,
  resetKey,
}: UseProgressTimerProps): number {
  const progressRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);
  const pausedAtRef = useRef<number>(0);
  const frameRef = useRef<number>();
  const [, forceUpdate] = useRef<number>(0) as any;
  
  // Use state for re-rendering
  const progressStateRef = useRef(0);

  useEffect(() => {
    // Reset on key change
    progressRef.current = 0;
    pausedAtRef.current = 0;
    startTimeRef.current = null;
    progressStateRef.current = 0;
  }, [resetKey]);

  useEffect(() => {
    if (isPaused) {
      // Store current progress when pausing
      pausedAtRef.current = progressRef.current;
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      return;
    }

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        // Account for any previously accumulated progress
        const alreadyElapsed = (pausedAtRef.current / 100) * duration;
        startTimeRef.current = timestamp - alreadyElapsed;
      }

      const elapsed = timestamp - startTimeRef.current;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      
      progressRef.current = newProgress;
      progressStateRef.current = newProgress;

      // Force re-render for smooth animation
      const event = new CustomEvent('progressUpdate', { detail: newProgress });
      window.dispatchEvent(event);

      if (newProgress >= 100) {
        onComplete();
      } else {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [duration, isPaused, onComplete, resetKey]);

  return progressStateRef.current;
}

