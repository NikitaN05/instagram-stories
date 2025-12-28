import type { Story } from '../types';

interface StoryTrayProps {
  stories: Story[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onStorySelect: (index: number) => void;
  viewedStories: Set<string>;
}

/**
 * Horizontal scrolling story tray with Instagram-style gradient rings
 * Shows skeleton loaders while fetching
 * First item is always "Your Story"
 * Viewed stories show gray ring instead of colorful gradient
 */
export function StoryTray({ stories, loading, error, onRetry, onStorySelect, viewedStories }: StoryTrayProps) {
  if (error) {
    return (
      <div className="story-tray-error">
        <p>Failed to load stories</p>
        <button onClick={onRetry} className="retry-btn">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="story-tray-container">
      <div className="story-tray">
        {/* Your Story - Always first */}
        <div className="story-item your-story">
          <div className="story-ring your-story-ring">
            <img
              src="/avatars/avatar-me.svg"
              alt="Your story"
              className="story-avatar"
            />
            <div className="add-story-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </div>
          </div>
          <span className="story-username">Your story</span>
        </div>

        {loading ? (
          // Skeleton loaders
          Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="story-item skeleton">
              <div className="story-ring">
                <div className="story-avatar-skeleton" />
              </div>
              <div className="story-username-skeleton" />
            </div>
          ))
        ) : (
          // Actual stories
          stories.map((story, index) => {
            const isViewed = viewedStories.has(story.id);
            return (
              <button
                key={story.id}
                className={`story-item ${isViewed ? 'viewed' : ''}`}
                onClick={() => onStorySelect(index)}
                aria-label={`View ${story.user}'s story${isViewed ? ' (viewed)' : ''}`}
              >
                <div className={`story-ring ${isViewed ? 'viewed' : ''}`}>
                  <img
                    src={story.avatar}
                    alt={story.user}
                    className="story-avatar"
                    loading="lazy"
                  />
                </div>
                <span className="story-username">{story.user}</span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
