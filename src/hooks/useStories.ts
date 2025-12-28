import { useState, useEffect, useCallback } from 'react';
import type { Story } from '../types';

interface UseStoriesReturn {
  stories: Story[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

/**
 * Custom hook to fetch stories from external JSON file
 * Handles loading states and error handling with retry capability
 */
export function useStories(): UseStoriesReturn {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStories = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch from the external JSON file in public folder
      const response = await fetch('/data/stories.json');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch stories: ${response.status}`);
      }

      const data: Story[] = await response.json();
      
      // Simulate network delay for demo purposes (shows loading state)
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setStories(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load stories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStories();
  }, [fetchStories]);

  return {
    stories,
    loading,
    error,
    retry: fetchStories,
  };
}

