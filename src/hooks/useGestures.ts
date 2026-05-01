import { type RefObject, useEffect, useRef } from "react";

export interface UseGesturesOptions {
  enabled?: boolean;
  containerRef: RefObject<HTMLElement | HTMLImageElement>;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onPinch?: () => void;
  onDoubleTap?: () => void;
}

export function useGestures({
  enabled = true,
  containerRef,
  onSwipeLeft,
  onSwipeRight,
  onPinch,
  onDoubleTap,
}: UseGesturesOptions) {
  const lastTapTime = useRef(0);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const initialDistance = useRef(0);

  const onSwipeLeftRef = useRef(onSwipeLeft);
  const onSwipeRightRef = useRef(onSwipeRight);
  const onPinchRef = useRef(onPinch);
  const onDoubleTapRef = useRef(onDoubleTap);

  useEffect(() => {
    onSwipeLeftRef.current = onSwipeLeft;
    onSwipeRightRef.current = onSwipeRight;
    onPinchRef.current = onPinch;
    onDoubleTapRef.current = onDoubleTap;
  }, [onSwipeLeft, onSwipeRight, onPinch, onDoubleTap]);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    const element = containerRef.current;

    const getDistance = (touches: TouchList): number => {
      if (touches.length < 2) return 0;
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartX.current = e.touches[0].clientX;
        touchStartY.current = e.touches[0].clientY;

        const now = Date.now();
        if (now - lastTapTime.current < 300) {
          onDoubleTapRef.current?.();
          lastTapTime.current = 0;
        } else {
          lastTapTime.current = now;
        }
      } else if (e.touches.length === 2) {
        initialDistance.current = getDistance(e.touches);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const currentDistance = getDistance(e.touches);
        const threshold = 10;

        if (Math.abs(currentDistance - initialDistance.current) > threshold) {
          onPinchRef.current?.();
          initialDistance.current = currentDistance;
        }
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.changedTouches.length === 1) {
        const touch = e.changedTouches[0];
        const deltaX = touch.clientX - touchStartX.current;
        const deltaY = touch.clientY - touchStartY.current;
        const minSwipeDistance = 50;

        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
          if (deltaX > 0) {
            onSwipeRightRef.current?.();
          } else {
            onSwipeLeftRef.current?.();
          }
        }
      }
    };

    element.addEventListener("touchstart", handleTouchStart as EventListener, { passive: true });
    element.addEventListener("touchmove", handleTouchMove as EventListener, { passive: true });
    element.addEventListener("touchend", handleTouchEnd as EventListener, { passive: true });

    return () => {
      element.removeEventListener("touchstart", handleTouchStart as EventListener);
      element.removeEventListener("touchmove", handleTouchMove as EventListener);
      element.removeEventListener("touchend", handleTouchEnd as EventListener);
    };
  }, [enabled, containerRef]);
}
