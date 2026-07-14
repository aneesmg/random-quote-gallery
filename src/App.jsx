import { useState, useCallback } from 'react';
import useUnsplash from './hooks/useUnsplash';
import useDebounce from './hooks/useDebounce';
import SearchBar from './components/SearchBar';
import GalleryGrid from './components/GalleryGrid';
import Lightbox from './components/Lightbox';

const quotes = [
  "The only way to do great work is to love what you do.",
  "Creativity is intelligence having fun.",
  "A picture is a poem without words.",
  "Every artist was first an amateur.",
  "Art enables us to find ourselves and lose ourselves at the same time.",
  "Photography is the story I fail to put into words.",
  "The best images are the ones that retain their strength and impact over time.",
];

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const query = debouncedSearchTerm.trim() || 'nature';
  const { images, loading, error } = useUnsplash(query);
  const isSearching = searchTerm !== debouncedSearchTerm && searchTerm !== '';

  const handleClear = () => setSearchTerm('');

  const handleImageClick = useCallback((index) => setSelectedIndex(index), []);
  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  }, [images.length]);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  }, [images.length]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Image Gallery</h1>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onClear={handleClear}
          isSearching={isSearching}
        />
      </header>
      <main className="app-main">
        <GalleryGrid images={images} loading={loading} error={error} quotes={quotes} onImageClick={handleImageClick} />
      </main>
      {selectedIndex !== null && (
        <Lightbox
          image={images[selectedIndex]}
          images={images}
          currentIndex={selectedIndex}
          quotes={quotes}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  );
};

export default App;
