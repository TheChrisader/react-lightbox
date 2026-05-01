import { createPortal } from "react-dom";

import { cn } from "../utils/cn";
import { usePhotoContext, useParentViewId } from "../context";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { useKeyboard } from "../hooks/useKeyboard";

import type { PhotoViewContentProps } from "../types";

const DEFAULT_CONTENT_CLASSES = "rlb-content";

export function PhotoViewContent({
  children,
  className,
  style,
  resetStyles,
}: PhotoViewContentProps = {}) {
  const { isOpen, originViewId, close, next, prev, settings } = usePhotoContext();
  const parentViewId = useParentViewId();
  const containerRef = useFocusTrap(isOpen);

  useKeyboard({
    enabled: isOpen && settings.enableKeyboardNav !== false,
    onEscape: close,
    onArrowLeft: prev,
    onArrowRight: next,
  });

  const isOrigin = originViewId === parentViewId;

  if (!isOpen || !isOrigin || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      ref={containerRef}
      className={resetStyles ? className : cn(DEFAULT_CONTENT_CLASSES, className)}
      style={style}
      role="dialog"
      aria-modal="true"
      tabIndex={-1}
    >
      {children}
    </div>,
    document.body
  );
}
