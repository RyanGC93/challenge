import './CharacterDetail.css'

/**
 * CharacterDetail Component
 * 
 * TODO: Implement displaying detailed character information
 * Display at least:
 * - Name
 * - Height
 * - Mass
 * - Birth Year
 * - Gender
 * - Eye Color
 * - Hair Color
 * - Skin Color
 * 
 * Bonus: Fetch and display the films this character appeared in
 * 
 * @param {Object} character - Character object from SWAPI
 */
function CharacterDetail({ character }) {
  if (!character) {
    return null
  }

  // TODO: Implement the detailed character view
  // Format the data nicely and display all available character properties
  
  return (
    <div className="character-detail">
      <h2 className="detail-header">{character.name || 'Unknown Character'}</h2>
      
      <div className="detail-content">
        {/* TODO: Add character details here */}
        <p>Character details coming soon...</p>
        
        {/* Example structure - replace with actual data */}
        {/* 
        <div className="detail-section">
          <h3>Physical Attributes</h3>
          <div className="detail-item">
            <span className="label">Height:</span>
            <span className="value">{character.height} cm</span>
          </div>
          <div className="detail-item">
            <span className="label">Mass:</span>
            <span className="value">{character.mass} kg</span>
          </div>
        </div>
        */}
      </div>
    </div>
  )
}

export default CharacterDetail

