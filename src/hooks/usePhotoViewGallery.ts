import { usePhotoContext } from "../context";

export function usePhotoViewGallery() {
  const { openGallery, close, next, prev, views, currentIndex, isOpen } = usePhotoContext();

  return {
    openGallery,
    close,
    next,
    prev,
    currentIndex,
    totalImages: views.length,
    isOpen,
  };
}
