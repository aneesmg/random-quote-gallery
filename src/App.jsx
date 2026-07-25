import { useState } from 'react';
import useUnsplash from './hooks/useUnsplash';
import useDebounce from './hooks/useDebounce';
import SearchBar from './components/SearchBar';
import GalleryGrid from './components/GalleryGrid';
import Lightbox from './components/Lightbox';

const quotes = [
  "Every photo is a self-portrait of the person who took it.",
  "The light changes everything. So does the mood.",
  "Sometimes you get the shot, sometimes the shot gets you.",
  "I don't take pictures of things I like — I take pictures of things I can't stop looking at.",
  "A good photograph is one that communicates a fact, touches the heart, and leaves the viewer a changed person.",
  "The camera is an instrument that teaches people how to see without a camera.",
  "Photography is the art of frozen time.",
];

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const query = debouncedSearchTerm.trim() || 'nature';
  const { images, loading, error } = useUnsplash(query);
  const isSearching = searchTerm !== debouncedSearchTerm && searchTerm !== '';

  const handleClear = () => setSearchTerm('');

  const handleImageClick = (index) => setSelectedIndex(index);

  const goNext = () => {
    setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const goPrev = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>EXPOSURE</h1>
        <p className="tagline">curated photography</p>
        {!loading && images.length > 0 && (
          <p className="photo-count">{images.length} photos</p>
        )}
        <div className="header-divider" />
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
      <footer className="app-footer">
        powered by the unsplash api
      </footer>
      {selectedIndex !== null && (
        <Lightbox
          image={images[selectedIndex]}
          images={images}
          currentIndex={selectedIndex}
          quotes={quotes}
          onClose={() => setSelectedIndex(null)}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </div>
  );
};

export default App;
