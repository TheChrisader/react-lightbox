import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

import { cn } from "../utils/cn";
import { usePhotoContext, useParentViewId } from "../context";

import type { PhotoViewThumbnailProps } from "../types";

const DEFAULT_THUMBNAIL_CLASSES = "rlb-thumbnail";

export function PhotoViewThumbnail({
  src,
  className,
  alt,
  style,
  onClick,
  resetStyles,
}: PhotoViewThumbnailProps) {
  const { openView, storeThumbnailSrc } = usePhotoContext();
  const viewId = useParentViewId();
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (viewId && src) {
      storeThumbnailSrc(viewId, src);
    }
  }, [viewId, src, storeThumbnailSrc]);

  const handleClick = () => {
    onClick?.();
    openView(viewId);
  };

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      className={resetStyles ? className : cn(DEFAULT_THUMBNAIL_CLASSES, className)}
      style={style}
      layoutId={viewId}
      onClick={handleClick}
    />
  );
}
