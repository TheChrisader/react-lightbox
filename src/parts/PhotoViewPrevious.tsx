import { cn } from "../utils/cn";
import { usePhotoContext } from "../context";

import type { PhotoViewButtonProps } from "../types";

const DEFAULT_PREVIOUS_CLASSES = "rlb-button rlb-previous";

export function PhotoViewPrevious({
  className,
  style,
  children,
  onClick,
  resetStyles,
}: PhotoViewButtonProps = {}) {
  const { prev, currentIndex, views, settings } = usePhotoContext();

  const isDisabled = views.length <= 1 || (!settings.loop && currentIndex <= 0);

  const handleClick = () => {
    onClick?.();
    prev();
  };

  return (
    <button
      className={resetStyles ? className : cn(DEFAULT_PREVIOUS_CLASSES, className)}
      style={style}
      onClick={handleClick}
      disabled={isDisabled}
      aria-label="Previous image"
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
          <polyline points="15 18 9 12 15 6" />
        </svg>
      )}
    </button>
  );
}
