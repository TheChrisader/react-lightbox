import { AnimatePresence, motion } from "framer-motion";
import {
  type MouseEvent as ReactMouseEvent,
  type RefObject,
  type WheelEvent as ReactWheelEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "../utils/cn";
import { usePhotoContext, useParentViewId } from "../context";
import { useGestures } from "../hooks/useGestures";
import { useImagePreloader } from "../hooks/useImagePreloader";
import { useZoomPan } from "../hooks/useZoomPan";
import { getSlideAnimation } from "../utils/animation";

import { PhotoViewError } from "./PhotoViewError";
import { PhotoViewSpinner } from "./PhotoViewSpinner";

import type { PhotoViewImageProps } from "../types";

const DEFAULT_IMAGE_CLASSES = "rlb-image";

export function PhotoViewImage({
  src,
  className,
  alt,
  style,
  resetStyles,
}: PhotoViewImageProps = {}) {
  const {
    getThumbnailSrc,
    activeViewId,
    originViewId,
    navigationDirection,
    next,
    prev,
    isOpen,
    settings,
  } = usePhotoContext();
  const parentViewId = useParentViewId();

  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const {
    state,
    containerRef,
    reset,
    handleZoomClick,
    handleWheel,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
  } = useZoomPan(isOpen && originViewId === parentViewId, {
    minZoom: settings.minZoom,
    maxZoom: settings.maxZoom,
    zoomLevels: settings.zoomLevels,
  });

  const imgRef = useRef<HTMLImageElement>(null);

  const finalSrc = src ?? getThumbnailSrc(activeViewId ?? parentViewId);
  const { isLoading } = useImagePreloader(finalSrc, isOpen && originViewId === parentViewId);

  useGestures({
    enabled: isOpen && originViewId === parentViewId && settings?.enableTouchGestures !== false,
    containerRef: imgRef as RefObject<HTMLElement | HTMLImageElement>,
    onSwipeLeft: next,
    onSwipeRight: prev,
    onPinch: handleZoomClick,
    onDoubleTap: handleZoomClick,
  });

  useEffect(() => {
    if (!isOpen) {
      setImageLoaded(false);
      setImageError(false);
      reset();
    }
  }, [isOpen, reset]);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [activeViewId]);

  const handleLoad = () => {
    setImageLoaded(true);
  };

  const handleError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const handleMouseDown = (e: ReactMouseEvent) => {
    if (state.scale > 1) {
      handleDragStart(e.clientX, e.clientY);
    }
  };

  const handleMouseMove = (e: ReactMouseEvent) => {
    handleDragMove(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    handleDragEnd();
  };

  const handleClick = () => {
    if (state.scale === 1 && !state.isDragging) {
      handleZoomClick();
    }
  };

  const handleWheelEvent = (e: ReactWheelEvent) => {
    handleWheel(e.nativeEvent);
  };

  const layoutId =
    originViewId === parentViewId && isOpen ? (activeViewId ?? parentViewId) : undefined;

  const animation = navigationDirection
    ? getSlideAnimation(navigationDirection, settings.animationDuration)
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: (settings.animationDuration ?? 300) / 1000 },
      };

  if (!finalSrc) {
    return null;
  }

  if (imageError) {
    return <PhotoViewError />;
  }

  return (
    <div
      ref={containerRef}
      className="rlb-image-stage"
      onWheel={handleWheelEvent}
    >
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key={activeViewId ?? parentViewId}
            style={{ position: "relative" }}
            layoutId={layoutId}
            {...animation}
          >
            {isLoading && !imageLoaded && <PhotoViewSpinner />}
            <motion.img
              ref={imgRef}
              src={finalSrc}
              alt={alt}
              className={resetStyles ? className : cn(DEFAULT_IMAGE_CLASSES, className)}
              style={{
                ...style,
                cursor: state.scale > 1 ? "grab" : "zoom-in",
                transform: `translate(${state.positionX}px, ${state.positionY}px) scale(${state.scale})`,
                transition: state.isDragging ? "none" : "transform 0.2s ease-out",
                opacity: imageLoaded ? 1 : 0,
              }}
              onLoad={handleLoad}
              onError={handleError}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleDragEnd}
              onClick={handleClick}
              draggable={false}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
