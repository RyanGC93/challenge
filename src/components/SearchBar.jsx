import './SearchBar.css'

/**
 * SearchBar Component
 * 
 * TODO: This component is already functional, but you can enhance it with:
 * - Debouncing for better performance
 * - Clear button
 * - Keyboard shortcuts
 */
function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search characters by name..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
    </div>
  )
}

export default SearchBar

