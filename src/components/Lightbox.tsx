import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '../data/projects';

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const image = images[currentIndex];
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, images.length, onChangeIndex, onClose]);

  if (!image) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) onChangeIndex((currentIndex + 1) % images.length);
      else onChangeIndex((currentIndex - 1 + images.length) % images.length);
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-content">
        <div className="lightbox-toolbar">
          <div className="lightbox-meta">
            <span className="category-chip">{image.category}</span>
            <span className="lightbox-counter">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
          <button
            type="button"
            className="btn-pill-outline lightbox-close-btn"
            onClick={onClose}
            aria-label="Close preview"
          >
            <X size={16} />
            Close
          </button>
        </div>

        <div
          className="lightbox-img-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img src={image.src} alt={image.alt} />
        </div>

        <div className="lightbox-footer">
          <p className="lightbox-caption">{image.caption}</p>
          {images.length > 1 && (
            <div className="lightbox-nav-btns">
              <button
                type="button"
                className="btn-pill-outline"
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={16} />
                Prev
              </button>
              <button
                type="button"
                className="btn-pill-dark"
                onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                aria-label="Next screenshot"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
