import { createContext, useContext } from "react";

import type { PhotoContextValue } from "./types";

export const PhotoContext = createContext<PhotoContextValue | null>(null);
export const PhotoViewIdContext = createContext<string | null>(null);

export function usePhotoContext(): PhotoContextValue {
  const context = useContext(PhotoContext);
  if (!context) {
    throw new Error("usePhotoContext must be used within PhotoProvider");
  }
  return context;
}

export function useParentViewId(): string {
  const viewId = useContext(PhotoViewIdContext);
  if (viewId === null) {
    throw new Error("useParentViewId must be used within a PhotoView");
  }
  return viewId;
}
