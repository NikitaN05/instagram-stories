interface BottomNavProps {
  activeTab?: 'home' | 'search' | 'reels' | 'profile';
}

/**
 * Instagram-style bottom navigation bar
 * Icons: Home, Search, Reels, Profile
 */
export function BottomNav({ activeTab = 'home' }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <button 
        className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
        aria-label="Home"
        aria-current={activeTab === 'home' ? 'page' : undefined}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill={activeTab === 'home' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" fill={activeTab === 'home' ? 'var(--bg-primary)' : 'none'} />
        </svg>
      </button>

      <button 
        className={`nav-item ${activeTab === 'search' ? 'active' : ''}`}
        aria-label="Search"
        aria-current={activeTab === 'search' ? 'page' : undefined}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={activeTab === 'search' ? '3' : '2'}>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>

      <button 
        className={`nav-item ${activeTab === 'reels' ? 'active' : ''}`}
        aria-label="Reels"
        aria-current={activeTab === 'reels' ? 'page' : undefined}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="3" />
          <line x1="2" y1="8" x2="22" y2="8" />
          <line x1="8" y1="2" x2="8" y2="8" />
          <line x1="16" y1="2" x2="16" y2="8" />
          <polygon points="10 12 16 15 10 18" fill={activeTab === 'reels' ? 'currentColor' : 'none'} />
        </svg>
      </button>

      <button 
        className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
        aria-label="Profile"
        aria-current={activeTab === 'profile' ? 'page' : undefined}
      >
        <div className={`profile-icon ${activeTab === 'profile' ? 'active' : ''}`}>
          <img src="/avatars/avatar-me.svg" alt="Your profile" />
        </div>
      </button>
    </nav>
  );
}

