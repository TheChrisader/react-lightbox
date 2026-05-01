import { cn } from "../utils/cn";

import type { PhotoViewButtonProps } from "../types";

export type PhotoViewErrorProps = PhotoViewButtonProps;

export function PhotoViewError({
  className,
  style,
  resetStyles,
}: PhotoViewErrorProps = {}) {
  return (
    <div className={resetStyles ? className : cn("rlb-error", className)} style={style}>
      <p>Failed to load image</p>
    </div>
  );
}
