import { useContext, useEffect, useRef, type ReactNode } from "react";

import { PhotoContext, PhotoViewIdContext } from "./context";
import { PhotoViewBackdrop } from "./parts/PhotoViewBackdrop";
import { PhotoViewClose } from "./parts/PhotoViewClose";
import { PhotoViewContent } from "./parts/PhotoViewContent";
import { PhotoViewCurrent } from "./parts/PhotoViewCurrent";
import { PhotoViewError } from "./parts/PhotoViewError";
import { PhotoViewImage } from "./parts/PhotoViewImage";
import { PhotoViewNext } from "./parts/PhotoViewNext";
import { PhotoViewPrevious } from "./parts/PhotoViewPrevious";
import { PhotoViewSpinner } from "./parts/PhotoViewSpinner";
import { PhotoViewThumbnail } from "./parts/PhotoViewThumbnail";
import { PhotoViewTotal } from "./parts/PhotoViewTotal";

export interface PhotoViewProps {
  children?: ReactNode;
  id?: string;
}

type PhotoViewComponent = ((props: PhotoViewProps) => ReactNode) & {
  Backdrop: typeof PhotoViewBackdrop;
  Thumbnail: typeof PhotoViewThumbnail;
  Content: typeof PhotoViewContent;
  Image: typeof PhotoViewImage;
  Previous: typeof PhotoViewPrevious;
  Next: typeof PhotoViewNext;
  Close: typeof PhotoViewClose;
  Current: typeof PhotoViewCurrent;
  Total: typeof PhotoViewTotal;
  Spinner: typeof PhotoViewSpinner;
  Error: typeof PhotoViewError;
};

let viewIdCounter = 0;

export const PhotoView: PhotoViewComponent = function PhotoView({ children, id }: PhotoViewProps) {
  const contextValue = useContext(PhotoContext);
  const { registerView, unregisterView } = contextValue || {};
  const generatedId = useRef(`photoview-${++viewIdCounter}`);
  const viewId = id || generatedId.current;

  useEffect(() => {
    if (registerView) {
      registerView({ id: viewId });
    }
    return () => {
      if (unregisterView) {
        unregisterView(viewId);
      }
    };
  }, [viewId, registerView, unregisterView]);

  return <PhotoViewIdContext.Provider value={viewId}>{children}</PhotoViewIdContext.Provider>;
};

PhotoView.Backdrop = PhotoViewBackdrop;
PhotoView.Thumbnail = PhotoViewThumbnail;
PhotoView.Content = PhotoViewContent;
PhotoView.Image = PhotoViewImage;
PhotoView.Previous = PhotoViewPrevious;
PhotoView.Next = PhotoViewNext;
PhotoView.Close = PhotoViewClose;
PhotoView.Current = PhotoViewCurrent;
PhotoView.Total = PhotoViewTotal;
PhotoView.Spinner = PhotoViewSpinner;
PhotoView.Error = PhotoViewError;
