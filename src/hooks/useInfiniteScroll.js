import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook for infinite scroll functionality
 * @param {Function} fetchMore - Function to fetch more data
 * @param {boolean} hasMore - Whether there is more data to load
 * @returns {Object} - Ref to attach to scroll container and loading state
 */
export const useInfiniteScroll = (fetchMore, hasMore) => {
  const [isLoading, setIsLoading] = useState(false);
  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);

  const handleObserver = useCallback((entries) => {
    const target = entries[0];
    if (target.isIntersecting && hasMore && !isLoading) {
      setIsLoading(true);
      fetchMore().finally(() => {
        setIsLoading(false);
      });
    }
  }, [fetchMore, hasMore, isLoading]);

  useEffect(() => {
    const element = loadMoreRef.current;
    if (!element) return;

    const option = {
      root: null,
      rootMargin: '20px',
      threshold: 0
    };

    observerRef.current = new IntersectionObserver(handleObserver, option);
    observerRef.current.observe(element);

    return () => {
      if (observerRef.current && element) {
        observerRef.current.unobserve(element);
      }
    };
  }, [handleObserver]);

  return { loadMoreRef, isLoading };
};
