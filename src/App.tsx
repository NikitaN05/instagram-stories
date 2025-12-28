import { useState, useCallback } from 'react';
import { useStories } from './hooks/useStories';
import { StoryTray } from './components/StoryTray';
import { StoryViewer } from './components/StoryViewer';
import { BottomNav } from './components/BottomNav';

/**
 * Main App component with mobile-only layout
 * Desktop view shows centered phone frame
 */
function App() {
  const { stories, loading, error, retry } = useStories();
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
  // Track viewed stories for current session only (resets on page refresh)
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set());

  const handleStorySelect = (index: number) => {
    setSelectedStoryIndex(index);
    // Mark story as viewed when opened
    const storyId = stories[index]?.id;
    if (storyId) {
      setViewedStories(prev => new Set(prev).add(storyId));
    }
  };

  const handleCloseViewer = () => {
    setSelectedStoryIndex(null);
  };

  // Mark a story as viewed (called from StoryViewer when navigating)
  const handleStoryViewed = useCallback((storyId: string) => {
    setViewedStories(prev => new Set(prev).add(storyId));
  }, []);

  return (
    <div className="app-container">
      {/* Phone frame for desktop viewing */}
      <div className="phone-frame">
        {/* Phone notch */}
        <div className="phone-notch">
          <div className="notch-speaker" />
          <div className="notch-camera" />
        </div>

        {/* Main content area */}
        <div className="phone-content">
          {/* App header */}
          <header className="app-header">
            <h1 className="app-logo">instagram</h1>
            <div className="header-actions">
              <button className="icon-btn" aria-label="Notifications">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </button>
              <button className="icon-btn" aria-label="Messages">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </button>
            </div>
          </header>

          {/* Story tray */}
          <StoryTray
            stories={stories}
            loading={loading}
            error={error}
            onRetry={retry}
            onStorySelect={handleStorySelect}
            viewedStories={viewedStories}
          />

          {/* Divider */}
          <div className="content-divider" />

          {/* Placeholder feed content */}
          <div className="feed-placeholder">
            <div className="feed-card">
              <div className="feed-card-header">
                <div className="feed-avatar-skeleton" />
                <div className="feed-info-skeleton">
                  <div className="feed-name-skeleton" />
                  <div className="feed-location-skeleton" />
                </div>
              </div>
              <div className="feed-image-skeleton" />
              <div className="feed-actions-skeleton">
                <div className="feed-action-btn" />
                <div className="feed-action-btn" />
                <div className="feed-action-btn" />
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <BottomNav activeTab="home" />
        </div>

        {/* Story viewer modal - INSIDE phone frame */}
        {selectedStoryIndex !== null && stories.length > 0 && (
          <StoryViewer
            stories={stories}
            initialIndex={selectedStoryIndex}
            onClose={handleCloseViewer}
            onStoryViewed={handleStoryViewed}
          />
        )}

        {/* Phone home indicator */}
        <div className="phone-home-indicator" />
      </div>
    </div>
  );
}

export default App;
