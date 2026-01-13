import { useState, useEffect } from 'react'
import { fetchAllCharacters } from '../services/swapi'
import CharacterCard from './CharacterCard'
import LoadingSpinner from './LoadingSpinner'
import './CharacterList.css'

/**
 * CharacterList Component
 * 
 * TODO: Implement the following:
 * 1. Fetch characters from SWAPI using fetchAllCharacters
 * 2. Filter characters based on searchTerm (case-insensitive)
 * 3. Display loading state while fetching
 * 4. Handle errors gracefully
 * 5. Pass the onCharacterSelect callback to CharacterCard
 * 
 * @param {string} searchTerm - Search term to filter characters
 * @param {Function} onCharacterSelect - Callback when a character is selected
 */
function CharacterList({ searchTerm, onCharacterSelect }) {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // TODO: Implement useEffect to fetch characters on component mount
  useEffect(() => {
    // Your implementation here
    // 1. Set loading to true
    // 2. Call fetchAllCharacters()
    // 3. Update characters state
    // 4. Handle errors
    // 5. Set loading to false
  }, [])

  // TODO: Filter characters based on searchTerm
  const filteredCharacters = characters.filter(character => {
    // Your implementation here
    // Filter characters whose name includes the searchTerm (case-insensitive)
    return true // Remove this placeholder
  })

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="error-message">
        <p>Error loading characters: {error.message}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    )
  }

  return (
    <div className="character-list">
      <h2 className="list-header">
        Characters {searchTerm && `(filtered: ${filteredCharacters.length})`}
      </h2>
      
      {filteredCharacters.length === 0 ? (
        <div className="no-results">
          <p>No characters found{searchTerm && ` matching "${searchTerm}"`}</p>
        </div>
      ) : (
        <div className="character-grid">
          {/* TODO: Map through filteredCharacters and render CharacterCard for each */}
          {filteredCharacters.map((character) => (
            <CharacterCard
              key={character.url || character.name}
              character={character}
              onClick={() => onCharacterSelect(character)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CharacterList

