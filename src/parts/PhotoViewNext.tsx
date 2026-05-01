import { cn } from "../utils/cn";
import { usePhotoContext } from "../context";

import type { PhotoViewButtonProps } from "../types";

const DEFAULT_NEXT_CLASSES = "rlb-button rlb-next";

export function PhotoViewNext({
  className,
  style,
  children,
  onClick,
  resetStyles,
}: PhotoViewButtonProps = {}) {
  const { next, views, currentIndex, settings } = usePhotoContext();

  const isDisabled =
    views.length <= 1 || (!settings.loop && (currentIndex < 0 || currentIndex >= views.length - 1));

  const handleClick = () => {
    onClick?.();
    next();
  };

  return (
    <button
      className={resetStyles ? className : cn(DEFAULT_NEXT_CLASSES, className)}
      style={style}
      onClick={handleClick}
      disabled={isDisabled}
      aria-label="Next image"
      type="button"
    >
      {children ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      )}
    </button>
  );
}
