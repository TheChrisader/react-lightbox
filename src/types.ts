import type { CSSProperties, ReactNode } from "react";

export interface PhotoContextValue {
  views: View[];
  activeViewId: string | null;
  currentIndex: number;
  originViewId: string | null;
  navigationDirection: 'next' | 'prev' | null;
  isOpen: boolean;
  registerView: (view: View) => void;
  unregisterView: (id: string) => void;
  openView: (viewId: string) => void;
  openGallery: (index?: number) => void;
  close: () => void;
  next: () => void;
  prev: () => void;
  getThumbnailSrc: (viewId: string) => string | undefined;
  storeThumbnailSrc: (viewId: string, src: string) => void;
  settings: PhotoProviderSettings;
}

export interface View {
  id: string;
  thumbnailSrc?: string;
}

export interface PhotoProviderSettings {
  preloadCount?: number;
  closeOnBackdropClick?: boolean;
  enableKeyboardNav?: boolean;
  enableTouchGestures?: boolean;
  animationDuration?: number;
  minZoom?: number;
  maxZoom?: number;
  zoomLevels?: number[];
  loop?: boolean;
}

export interface PhotoViewThumbnailProps {
  src: string;
  className?: string;
  alt?: string;
  style?: CSSProperties;
  onClick?: () => void;
  resetStyles?: boolean;
}

export interface PhotoViewImageProps {
  src?: string;
  className?: string;
  alt?: string;
  style?: CSSProperties;
  resetStyles?: boolean;
}

export interface PhotoViewContentProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  resetStyles?: boolean;
}

export interface PhotoViewButtonProps {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onClick?: () => void;
  resetStyles?: boolean;
}

export interface PhotoViewLabelProps {
  className?: string;
  style?: CSSProperties;
  render?: (index: number, total: number) => ReactNode;
  resetStyles?: boolean;
}

export interface ZoomPanState {
  scale: number;
  positionX: number;
  positionY: number;
  isDragging: boolean;
  startX: number;
  startY: number;
}
