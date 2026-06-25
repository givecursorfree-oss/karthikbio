'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ProtectedImageProps {
  imageId: string;
  className?: string;
}

export function ProtectedImage({ imageId, className }: ProtectedImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let blobUrl: string | null = null;
    let cancelled = false;
    let bitmap: ImageBitmap | null = null;

    function drawToCanvas(image: CanvasImageSource, width: number, height: number) {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;

      const context = canvas.getContext('2d');
      if (!context) return;

      const imageWidth = 'naturalWidth' in image ? image.naturalWidth : width;
      const imageHeight = 'naturalHeight' in image ? image.naturalHeight : height;
      const scale = Math.max(width / imageWidth, height / imageHeight);
      const drawWidth = imageWidth * scale;
      const drawHeight = imageHeight * scale;
      const offsetX = (width - drawWidth) / 2;
      const offsetY = (height - drawHeight) / 2;

      canvas.width = width;
      canvas.height = height;
      context.clearRect(0, 0, width, height);
      context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
      setLoaded(true);
    }

    async function loadImage() {
      try {
        const response = await fetch(`/api/images/protected?id=${encodeURIComponent(imageId)}`, {
          credentials: 'same-origin',
        });

        if (!response.ok) {
          throw new Error('Failed to load protected image');
        }

        const blob = await response.blob();
        if (cancelled) {
          return;
        }

        blobUrl = URL.createObjectURL(blob);
        bitmap = await createImageBitmap(blob);

        const container = containerRef.current;
        const width = container?.clientWidth || bitmap.width;
        const height = container?.clientHeight || bitmap.height;
        drawToCanvas(bitmap, width, height);
      } catch {
        if (!cancelled) {
          setError(true);
        }
      }
    }

    setLoaded(false);
    setError(false);
    void loadImage();

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      return () => {
        cancelled = true;
        if (blobUrl) URL.revokeObjectURL(blobUrl);
        bitmap?.close();
      };
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!bitmap || !entry) return;
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        drawToCanvas(bitmap, width, height);
      }
    });
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      bitmap?.close();
    };
  }, [imageId]);

  return (
    <div
      ref={containerRef}
      className={cn('protected-image relative h-full w-full overflow-hidden', className)}
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
      onCopy={(event) => event.preventDefault()}
    >
      <canvas
        ref={canvasRef}
        className={cn(
          'protected-image-canvas h-full w-full object-cover transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
        draggable={false}
        role="img"
        aria-label="Photo"
      />
      <div className="protected-image-overlay absolute inset-0" aria-hidden="true" />
      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse bg-black/5 dark:bg-white/5" />
      )}
      {error && <div className="absolute inset-0 bg-muted" />}
    </div>
  );
}

export default ProtectedImage;
