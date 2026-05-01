import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { DEFAULT_PRELOAD_COUNT } from "./constants";
import { PhotoContext } from "./context";

import type { PhotoProviderSettings, PhotoContextValue, View } from "./types";

export interface PhotoProviderProps {
  children: ReactNode;
  settings?: Partial<PhotoProviderSettings>;
}

const defaultSettings: PhotoProviderSettings = {
  preloadCount: DEFAULT_PRELOAD_COUNT,
  closeOnBackdropClick: true,
  enableKeyboardNav: true,
  enableTouchGestures: true,
  animationDuration: 300,
  minZoom: 1,
  maxZoom: 4,
  zoomLevels: [1, 1.5, 2.5],
  loop: false,
};

export function PhotoProvider({ children, settings: userSettings = {} }: PhotoProviderProps) {
  const [views, setViews] = useState<View[]>([]);
  const [activeViewId, setActiveViewId] = useState<string | null>(null);
  const [originViewId, setOriginViewId] = useState<string | null>(null);
  const [navigationDirection, setNavigationDirection] = useState<'next' | 'prev' | null>(null);
  const [thumbnailSrcMap, setThumbnailSrcMap] = useState<Map<string, string>>(new Map());

  const isOpen = activeViewId !== null;

  const viewsRef = useRef<View[]>([]);

  useEffect(() => {
    viewsRef.current = views;
  }, [views]);

  const currentIndex = useMemo(() => {
    if (!activeViewId) return -1;
    return views.findIndex((v) => v.id === activeViewId);
  }, [activeViewId, views]);

  const settings: PhotoProviderSettings = useMemo(
    () => ({ ...defaultSettings, ...userSettings }),
    [userSettings]
  );

  const registerView = useCallback((view: View) => {
    setViews((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === view.id);
      if (existingIndex === -1) {
        return [...prev, view];
      }

      const next = [...prev];
      next[existingIndex] = { ...next[existingIndex], ...view };
      return next;
    });
  }, []);

  const unregisterView = useCallback((id: string) => {
    setViews((prev) => prev.filter((v) => v.id !== id));
    setThumbnailSrcMap((prev) => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const openView = useCallback((viewId: string) => {
    if (!originViewId) {
      setOriginViewId(viewId);
    }
    setActiveViewId(viewId);
  }, [originViewId]);

  const openGallery = useCallback((index: number = 0) => {
    if (views.length === 0) return;
    if (index < 0) index = 0;
    if (index >= views.length) index = views.length - 1;
    openView(views[index].id);
  }, [views, openView]);

  const close = useCallback(() => {
    setActiveViewId(null);
    setOriginViewId(null);
    setNavigationDirection(null);
  }, []);

  const next = useCallback(() => {
    const currentViews = viewsRef.current;
    if (currentViews.length === 0) return;

    const idx = currentIndex;
    if (idx < 0) return;

    if (settings.loop && idx === currentViews.length - 1) {
      setNavigationDirection('next');
      setActiveViewId(currentViews[0].id);
    } else if (idx < currentViews.length - 1) {
      setNavigationDirection('next');
      setActiveViewId(currentViews[idx + 1].id);
    }
  }, [currentIndex, settings.loop]);

  const prev = useCallback(() => {
    const currentViews = viewsRef.current;
    if (currentViews.length === 0) return;

    const idx = currentIndex;
    if (idx < 0) return;

    if (settings.loop && idx === 0) {
      setNavigationDirection('prev');
      setActiveViewId(currentViews[currentViews.length - 1].id);
    } else if (idx > 0) {
      setNavigationDirection('prev');
      setActiveViewId(currentViews[idx - 1].id);
    }
  }, [currentIndex, settings.loop]);

  const getThumbnailSrc = useCallback(
    (viewId: string): string | undefined => thumbnailSrcMap.get(viewId),
    [thumbnailSrcMap]
  );

  const storeThumbnailSrc = useCallback((viewId: string, src: string) => {
    setThumbnailSrcMap((prev) => new Map(prev).set(viewId, src));
    setViews((prev) =>
      prev.map((view) => (view.id === viewId ? { ...view, thumbnailSrc: src } : view))
    );
  }, []);

  const contextValue = useMemo<PhotoContextValue>(
    () => ({
      views,
      activeViewId,
      currentIndex,
      originViewId,
      navigationDirection,
      isOpen,
      registerView,
      unregisterView,
      openView,
      openGallery,
      close,
      next,
      prev,
      getThumbnailSrc,
      storeThumbnailSrc,
      settings,
    }),
    [
      views,
      activeViewId,
      currentIndex,
      originViewId,
      navigationDirection,
      isOpen,
      registerView,
      unregisterView,
      openView,
      openGallery,
      close,
      next,
      prev,
      getThumbnailSrc,
      storeThumbnailSrc,
      settings,
    ]
  );

  return <PhotoContext.Provider value={contextValue}>{children}</PhotoContext.Provider>;
}
