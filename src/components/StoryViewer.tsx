import { useState, useEffect, useCallback, useRef } from 'react';
import type { Story } from '../types';
import { ProgressBars } from './ProgressBars';

interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  onClose: () => void;
  onStoryViewed: (storyId: string) => void;
}

const STORY_DURATION = 5000; // 5 seconds per story

/**
 * Fullscreen story viewer modal
 * Features: tap navigation, auto-advance, progress bars, pause on image load
 */
export function StoryViewer({ stories, initialIndex, onClose, onStoryViewed }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(true); // Start paused until image loads
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [resetKey, setResetKey] = useState(0); // Key to force progress bar reset without animation
  
  const startTimeRef = useRef<number | null>(null);
  const pausedProgressRef = useRef(0);
  const frameRef = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);

  const currentStory = stories[currentIndex];

  // Mark current story as viewed when it changes
  useEffect(() => {
    if (currentStory) {
      onStoryViewed(currentStory.id);
    }
  }, [currentStory, onStoryViewed]);

  // Navigate to next story
  const goNext = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      // Cancel any ongoing animation immediately
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      
      setIsTransitioning(true);
      setProgress(0);
      startTimeRef.current = null;
      pausedProgressRef.current = 0;
      setResetKey(prev => prev + 1); // Force fresh progress bar
      
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setImageLoaded(false);
        setIsPaused(true);
        setIsTransitioning(false);
      }, 150);
    } else {
      // Last story completed - close viewer
      onClose();
    }
  }, [currentIndex, stories.length, onClose]);

  // Navigate to previous story
  const goPrev = useCallback(() => {
    // Cancel any ongoing animation immediately
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }
    
    if (currentIndex > 0) {
      setIsTransitioning(true);
      setProgress(0);
      startTimeRef.current = null;
      pausedProgressRef.current = 0;
      setResetKey(prev => prev + 1); // Force fresh progress bar
      
      setTimeout(() => {
        setCurrentIndex(prev => prev - 1);
        setImageLoaded(false);
        setIsPaused(true);
        setIsTransitioning(false);
      }, 150);
    } else {
      // Reset current story progress instantly
      setProgress(0);
      startTimeRef.current = null;
      pausedProgressRef.current = 0;
      setResetKey(prev => prev + 1); // Force fresh progress bar
    }
  }, [currentIndex]);

  // Progress animation with requestAnimationFrame
  useEffect(() => {
    if (isPaused || !imageLoaded || isTransitioning) {
      pausedProgressRef.current = progress;
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      return;
    }

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        const alreadyElapsed = (pausedProgressRef.current / 100) * STORY_DURATION;
        startTimeRef.current = timestamp - alreadyElapsed;
      }

      const elapsed = timestamp - startTimeRef.current;
      const newProgress = Math.min((elapsed / STORY_DURATION) * 100, 100);
      
      setProgress(newProgress);

      if (newProgress >= 100) {
        goNext();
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
  }, [isPaused, imageLoaded, isTransitioning, goNext]);

  // Handle image load
  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
    setIsPaused(false);
  }, []);

  // Handle tap zones
  const handleTap = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const tapPosition = x / width;

    if (tapPosition < 0.4) {
      // Left 40% - previous
      goPrev();
    } else if (tapPosition > 0.6) {
      // Right 40% - next
      goNext();
    } else {
      // Middle - toggle pause
      setIsPaused(prev => !prev);
    }
  }, [goPrev, goNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          goPrev();
          break;
        case 'ArrowRight':
          goNext();
          break;
        case ' ':
          e.preventDefault();
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, goPrev, goNext]);

  // Focus trap
  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="story-viewer"
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`Story by ${currentStory.user}`}
    >
      {/* Progress bar - key forces remount for instant reset without backward animation */}
      <ProgressBars
        key={resetKey}
        total={1}
        current={0}
        progress={progress}
        isPaused={isPaused}
      />

      {/* Header */}
      <div className="story-header">
        <div className="story-user-info">
          <img 
            src={currentStory.avatar} 
            alt={currentStory.user}
            className="story-header-avatar"
          />
          <div className="story-header-text">
            <span className="story-header-username">{currentStory.user}</span>
            <span className="story-header-time">{currentStory.timestamp}</span>
          </div>
        </div>
        <button 
          className="story-close-btn"
          onClick={onClose}
          aria-label="Close story"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Story image with tap zones */}
      <div 
        className={`story-content ${isTransitioning ? 'transitioning' : ''}`}
        onClick={handleTap}
      >
        {/* Loading skeleton */}
        {!imageLoaded && (
          <div className="story-loading">
            <div className="story-loading-spinner" />
          </div>
        )}
        
        {/* Story image */}
        <img
          key={currentStory.id}
          src={currentStory.image}
          alt={`Story by ${currentStory.user}`}
          className={`story-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
          draggable={false}
        />

        {/* Tap zone indicators (hidden, for accessibility) */}
        <div className="tap-zone tap-zone-left" aria-label="Previous story" />
        <div className="tap-zone tap-zone-right" aria-label="Next story" />
      </div>

      {/* Pause indicator */}
      {isPaused && imageLoaded && (
        <div className="pause-indicator">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        </div>
      )}
    </div>
  );
}
