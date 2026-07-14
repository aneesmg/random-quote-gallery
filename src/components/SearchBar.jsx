import { FiSearch, FiX } from 'react-icons/fi';

const SearchBar = ({ value, onChange, onClear, isSearching }) => {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />
      <input
        type="text"
        placeholder="Search for images..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {isSearching && <span className="search-spinner" />}
      {value && !isSearching && (
        <button className="clear-btn" onClick={onClear} aria-label="Clear search">
          <FiX />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
