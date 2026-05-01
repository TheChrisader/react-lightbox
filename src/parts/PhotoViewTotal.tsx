import { cn } from "../utils/cn";
import { usePhotoContext } from "../context";

import type { PhotoViewLabelProps } from "../types";

const DEFAULT_TOTAL_CLASSES = "rlb-label rlb-total";

export function PhotoViewTotal({
  className,
  style,
  render,
  resetStyles,
}: PhotoViewLabelProps = {}) {
  const { views } = usePhotoContext();

  const display = render ? render(views.length, views.length) : views.length;

  return (
    <span className={resetStyles ? className : cn(DEFAULT_TOTAL_CLASSES, className)} style={style}>
      {display}
    </span>
  );
}
