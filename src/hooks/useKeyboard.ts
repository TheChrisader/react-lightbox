import { useEffect, useRef } from "react";

export interface UseKeyboardOptions {
  enabled?: boolean;
  onEscape?: () => void;
  onArrowLeft?: () => void;
  onArrowRight?: () => void;
}

export function useKeyboard({
  enabled = true,
  onEscape,
  onArrowLeft,
  onArrowRight,
}: UseKeyboardOptions = {}) {
  const onEscapeRef = useRef(onEscape);
  const onArrowLeftRef = useRef(onArrowLeft);
  const onArrowRightRef = useRef(onArrowRight);

  useEffect(() => {
    onEscapeRef.current = onEscape;
    onArrowLeftRef.current = onArrowLeft;
    onArrowRightRef.current = onArrowRight;
  }, [onEscape, onArrowLeft, onArrowRight]);

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          e.preventDefault();
          onEscapeRef.current?.();
          break;
        case "ArrowLeft":
          e.preventDefault();
          onArrowLeftRef.current?.();
          break;
        case "ArrowRight":
          e.preventDefault();
          onArrowRightRef.current?.();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled]);
}
