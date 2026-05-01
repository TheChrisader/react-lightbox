import { useEffect, useRef, useState } from "react";

import { usePhotoContext } from "../context";

export function useImagePreloader(src: string | undefined, enabled = true) {
  const [isLoading, setIsLoading] = useState(true);
  const { settings, views, currentIndex } = usePhotoContext();
  const preloadCount = settings.preloadCount ?? 1;
  const loadedRefs = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!src || !enabled) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const loadImage = (url: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (loadedRefs.current.has(url)) {
          resolve();
          return;
        }

        const img = new Image();
        img.onload = () => {
          loadedRefs.current.add(url);
          resolve();
        };
        img.onerror = reject;
        img.src = url;
      });
    };

    const currentUrl = src;
    let isCancelled = false;

    loadImage(currentUrl)
      .then(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    if (preloadCount > 0 && currentIndex >= 0) {
      const neighborsToLoad: string[] = [];

      for (let i = 1; i <= preloadCount; i++) {
        const prevIndex = currentIndex - i;
        const nextIndex = currentIndex + i;

        if (prevIndex >= 0 && views[prevIndex]?.thumbnailSrc) {
          neighborsToLoad.push(views[prevIndex].thumbnailSrc!);
        }
        if (nextIndex < views.length && views[nextIndex]?.thumbnailSrc) {
          neighborsToLoad.push(views[nextIndex].thumbnailSrc!);
        }
      }

      neighborsToLoad.forEach((url) => {
        loadImage(url).catch(() => {});
      });
    }

    return () => {
      isCancelled = true;
    };
  }, [src, enabled, preloadCount, currentIndex, views]);

  return { isLoading };
}
