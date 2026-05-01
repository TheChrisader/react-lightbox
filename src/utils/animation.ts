import { ANIMATION_DURATION } from "../constants";

export function getSlideAnimation(direction: "next" | "prev", duration = ANIMATION_DURATION) {
  const xOffset = direction === "next" ? 50 : -50;

  return {
    initial: {
      opacity: 0,
      x: xOffset,
    },
    animate: {
      opacity: 1,
      x: 0,
    },
    exit: {
      opacity: 0,
      x: -xOffset,
    },
    transition: {
      duration: duration / 1000,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  };
}
