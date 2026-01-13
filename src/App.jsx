import { useState } from 'react'
import SearchBar from './components/SearchBar'
import CharacterList from './components/CharacterList'
import CharacterDetail from './components/CharacterDetail'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  // TODO: Implement the search functionality
  // This should filter characters based on the searchTerm

  // TODO: Implement character selection
  // When a character is clicked, set it as the selectedCharacter

  return (
    <div className="app">
      <header className="app-header">
        <h1>Star Wars Character Browser</h1>
        <p className="subtitle">A coding challenge using the Star Wars API</p>
      </header>

      <main className="app-main">
        <div className="search-section">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>

        <div className="content-section">
          <div className="characters-panel">
            {/* TODO: Pass the searchTerm to CharacterList to filter characters */}
            <CharacterList 
              searchTerm={searchTerm}
              onCharacterSelect={setSelectedCharacter}
            />
          </div>

          <div className="detail-panel">
            {/* TODO: Display CharacterDetail when a character is selected */}
            {selectedCharacter ? (
              <CharacterDetail character={selectedCharacter} />
            ) : (
              <div className="no-selection">
                <p>Select a character to view details</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App

