import React, { useEffect } from 'react';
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
          <div>
            <span className="category-chip">{image.category}</span>
            <span style={{ marginLeft: 10, fontSize: 13, color: '#6B7280' }}>
              {currentIndex + 1} / {images.length}
            </span>
          </div>
          <button
            type="button"
            className="btn-pill-outline"
            style={{ padding: '6px 12px' }}
            onClick={onClose}
            aria-label="Close preview"
          >
            <X size={16} />
            Close
          </button>
        </div>

        <div className="lightbox-img-stage">
          <img src={image.src} alt={image.alt} />
        </div>

        <div className="lightbox-footer">
          <p style={{ fontSize: 14, color: '#374151', flex: 1 }}>{image.caption}</p>
          {images.length > 1 && (
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn-pill-outline"
                style={{ padding: '7px 14px' }}
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={16} />
                Prev
              </button>
              <button
                type="button"
                className="btn-pill-dark"
                style={{ padding: '7px 14px' }}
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
