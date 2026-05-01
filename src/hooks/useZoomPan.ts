import { useCallback, useRef, useState } from "react";

import { DEFAULT_ZOOM_LEVELS, MAX_ZOOM, MIN_ZOOM } from "../constants";
import { calculateBounds } from "../utils/bounds";

import type { ZoomPanState } from "../types";

export interface UseZoomPanOptions {
  minZoom?: number;
  maxZoom?: number;
  zoomLevels?: number[];
}

export function useZoomPan(enabled = true, options: UseZoomPanOptions = {}) {
  const minZoom = options.minZoom ?? MIN_ZOOM;
  const maxZoom = options.maxZoom ?? MAX_ZOOM;
  const zoomLevels = options.zoomLevels?.length ? options.zoomLevels : [...DEFAULT_ZOOM_LEVELS];

  const [state, setState] = useState<ZoomPanState>({
    scale: 1,
    positionX: 0,
    positionY: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
  });

  const zoomIndexRef = useRef(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const reset = useCallback(() => {
    setState({
      scale: 1,
      positionX: 0,
      positionY: 0,
      isDragging: false,
      startX: 0,
      startY: 0,
    });
    zoomIndexRef.current = 0;
  }, []);

  const handleZoomClick = useCallback(() => {
    if (!enabled) return;

    zoomIndexRef.current = (zoomIndexRef.current + 1) % zoomLevels.length;
    const newScale = zoomLevels[zoomIndexRef.current];

    setState((prev) => ({
      ...prev,
      scale: newScale,
      positionX: newScale === 1 ? 0 : prev.positionX,
      positionY: newScale === 1 ? 0 : prev.positionY,
    }));
  }, [enabled, zoomLevels]);

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (!enabled) return;
      e.preventDefault();

      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      const newScale = Math.min(maxZoom, Math.max(minZoom, state.scale + delta));

      if (newScale !== state.scale) {
        setState((prev) => ({ ...prev, scale: newScale }));
      }
    },
    [enabled, maxZoom, minZoom, state.scale]
  );

  const handleDragStart = useCallback(
    (clientX: number, clientY: number) => {
      if (!enabled || state.scale <= 1) return;
      setState((prev) => ({
        ...prev,
        isDragging: true,
        startX: clientX - prev.positionX,
        startY: clientY - prev.positionY,
      }));
    },
    [enabled, state.scale]
  );

  const handleDragMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!state.isDragging) return;

      const container = containerRef.current;
      if (!container) return;

      const newX = clientX - state.startX;
      const newY = clientY - state.startY;

      const bounds = calculateBounds(container, state.scale);
      const boundedX = Math.min(Math.max(newX, bounds.minX), bounds.maxX);
      const boundedY = Math.min(Math.max(newY, bounds.minY), bounds.maxY);

      setState((prev) => ({
        ...prev,
        positionX: boundedX,
        positionY: boundedY,
      }));
    },
    [state.isDragging, state.startX, state.startY, state.scale]
  );

  const handleDragEnd = useCallback(() => {
    setState((prev) => ({ ...prev, isDragging: false }));
  }, []);

  return {
    state,
    containerRef,
    reset,
    handleZoomClick,
    handleWheel,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
  };
}
