import { useRef, type ImgHTMLAttributes } from 'react'
import { X, ZoomIn } from 'lucide-react'

type ImageZoomProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  src: string
  alt: string
  zoomSrc?: string
}

export function ImageZoom({ src, alt, zoomSrc = src, ...imageProps }: ImageZoomProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="image-zoom-trigger"
        aria-label={`Zoom image: ${alt}`}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <img {...imageProps} src={src} alt={alt} />
        <span className="image-zoom-icon" aria-hidden="true"><ZoomIn size={18} /></span>
      </button>
      <dialog
        ref={dialogRef}
        className="image-zoom-dialog"
        aria-label={alt}
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <button
          type="button"
          className="image-zoom-close"
          aria-label="Close zoomed image"
          autoFocus
          onClick={() => dialogRef.current?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
        <img src={zoomSrc} alt={alt} loading="lazy" onError={imageProps.onError} />
      </dialog>
    </>
  )
}

