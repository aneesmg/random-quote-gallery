const GalleryGrid = ({ images, loading, error, quotes, onImageClick }) => {
  if (loading) {
    return (
      <div className="gallery-status">
        <div className="spinner" />
        <p>Loading images...</p>
      </div>
    );
  }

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
          onClick={() => onImageClick(index)}
        >
          <img
            src={`${image.urls.raw}&w=400&q=80`}
            alt={image.alt_description || 'Gallery image'}
            loading="lazy"
          />
          <div className="gallery-item-overlay">
            <p className="quote">{quotes[index % quotes.length]}</p>
            <p className="photographer">— {image.user.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GalleryGrid;
