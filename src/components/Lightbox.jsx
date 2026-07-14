import { useEffect, useCallback } from 'react';
import { FiX, FiChevronLeft, FiChevronRight, FiDownload } from 'react-icons/fi';

const Lightbox = ({ image, images, currentIndex, quotes, onClose, onPrev, onNext }) => {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  const handleDownload = async () => {
    try {
      const res = await fetch(image.urls.full);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${image.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      window.open(image.urls.full, '_blank');
    }
  };

  if (!image) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          <FiX />
        </button>
        <div className="lightbox-image">
          <button className="lightbox-nav lightbox-prev" onClick={onPrev}>
            <FiChevronLeft />
          </button>
          <img
            src={`${image.urls.raw}&w=800&q=85`}
            alt={image.alt_description || 'Gallery image'}
          />
          <button className="lightbox-nav lightbox-next" onClick={onNext}>
            <FiChevronRight />
          </button>
        </div>
        <div className="lightbox-info">
          <h2 className="lightbox-quote">{quotes[currentIndex % quotes.length]}</h2>
          <p className="lightbox-author">— {image.user.name}</p>
          <div className="lightbox-meta">
            <span>{currentIndex + 1} / {images.length}</span>
          </div>
          <button className="lightbox-download" onClick={handleDownload}>
            <FiDownload /> Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
