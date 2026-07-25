import { FiDownload } from 'react-icons/fi';

const handleDownload = async (e, image) => {
  e.stopPropagation();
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
  } catch {
    window.open(image.urls.full, '_blank');
  }
};

const SkeletonGrid = () => (
  <div className="skeleton-grid">
    {Array.from({ length: 9 }, (_, i) => (
      <div key={i} className="skeleton-card" />
    ))}
  </div>
);

const GalleryGrid = ({ images, loading, error, quotes, onImageClick }) => {
  if (loading) return <SkeletonGrid />;

  if (error) {
    return (
      <div className="gallery-status error">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (!images.length) {
    return (
      <div className="gallery-status">
        <p>No images found. Try a different search.</p>
      </div>
    );
  }

  return (
    <div className="gallery-grid">
      {images.map((image, index) => (
        <div
          key={image.id}
          className="gallery-item"
          style={{ animationDelay: `${index * 35}ms` }}
          onClick={() => onImageClick(index)}
        >
          <img
            src={`${image.urls.raw}&w=400&q=75`}
            alt={image.alt_description || 'Gallery image'}
            loading="lazy"
          />
          <div className="gallery-item-overlay">
            <p className="quote">{quotes[index % quotes.length]}</p>
            <p className="photographer">{image.user.name}</p>
            <button
              className="grid-download-btn"
              onClick={(e) => handleDownload(e, image)}
              aria-label="Download image"
            >
              <FiDownload />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GalleryGrid;
