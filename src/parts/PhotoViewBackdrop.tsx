import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";

import { cn } from "../utils/cn";
import { SPRING_CONFIG } from "../constants";
import { usePhotoContext } from "../context";

import type { PhotoViewButtonProps } from "../types";

export type PhotoViewBackdropProps = PhotoViewButtonProps;

const DEFAULT_BACKDROP_CLASSES = "rlb-backdrop";

export function PhotoViewBackdrop({
  className,
  style,
  resetStyles,
}: PhotoViewBackdropProps = {}) {
  const { isOpen, close, settings } = usePhotoContext();

  const handleClick = () => {
    if (settings.closeOnBackdropClick !== false) {
      close();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={resetStyles ? className : cn(DEFAULT_BACKDROP_CLASSES, className)}
          style={style}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={SPRING_CONFIG}
          onClick={handleClick}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}
