import './CharacterCard.css'

/**
 * CharacterCard Component
 * 
 * Displays a single character in a card format
 * 
 * @param {Object} character - Character object from SWAPI
 * @param {Function} onClick - Callback function when card is clicked
 */
function CharacterCard({ character, onClick }) {
  // TODO: Implement the character card display
  // Display at least: name, and optionally other details like birth year, gender
  
  if (!character) {
    return null
  }

  return (
    <div className="character-card" onClick={onClick}>
      {/* TODO: Add character information here */}
      <h3>{character.name || 'Unknown Character'}</h3>
      {/* Add more character details as needed */}
    </div>
  )
}

export default CharacterCard

