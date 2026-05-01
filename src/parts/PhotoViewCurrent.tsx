import { cn } from "../utils/cn";
import { usePhotoContext } from "../context";

import type { PhotoViewLabelProps } from "../types";

const DEFAULT_CURRENT_CLASSES = "rlb-label rlb-current";

export function PhotoViewCurrent({
  className,
  style,
  render,
  resetStyles,
}: PhotoViewLabelProps = {}) {
  const { views, currentIndex } = usePhotoContext();

  if (currentIndex < 0) {
    return null;
  }

  const display = render ? render(currentIndex + 1, views.length) : currentIndex + 1;

  return (
    <span className={resetStyles ? className : cn(DEFAULT_CURRENT_CLASSES, className)} style={style}>
      {display}
    </span>
  );
}
