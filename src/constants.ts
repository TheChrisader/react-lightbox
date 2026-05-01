export const DEFAULT_ZOOM_LEVELS = [1, 1.5, 2.5] as const;
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4;
export const DEFAULT_PRELOAD_COUNT = 1;
export const ANIMATION_DURATION = 300;
export const SPRING_CONFIG = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};
