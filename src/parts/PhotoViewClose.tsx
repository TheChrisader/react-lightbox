import { cn } from "../utils/cn";
import { usePhotoContext } from "../context";

import type { PhotoViewButtonProps } from "../types";

const DEFAULT_CLOSE_CLASSES = "rlb-button rlb-close";

export function PhotoViewClose({
  className,
  style,
  children,
  onClick,
  resetStyles,
}: PhotoViewButtonProps = {}) {
  const { close } = usePhotoContext();

  const handleClick = () => {
    onClick?.();
    close();
  };

  return (
    <button
      className={resetStyles ? className : cn(DEFAULT_CLOSE_CLASSES, className)}
      style={style}
      onClick={handleClick}
      aria-label="Close lightbox"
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
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      )}
    </button>
  );
}
