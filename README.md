# Star Wars Character Browser - Coding Challenge

A React-based coding challenge that uses the Star Wars API (SWAPI) to build an interactive character browser.

## 🎯 Challenge Overview

Your task is to build a functional Star Wars character browser application. The project structure and basic components are already set up for you. You'll need to implement the core functionality to fetch, display, search, and view details of Star Wars characters.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## 📋 Tasks to Complete

### 1. API Service Implementation (`src/services/swapi.js`)

Implement the following functions:

- **`fetchAllCharacters()`**: Fetch all characters from the Star Wars API
  - Endpoint: `https://swapi.dev/api/people/`
  - Note: The API uses pagination. You can start with just the first page, or implement pagination to fetch all characters.
  
- **`fetchCharacterById(id)`**: Fetch a single character by ID
  - Endpoint: `https://swapi.dev/api/people/{id}/`

- **`fetchCharacterByUrl(url)`**: Fetch a character using a full URL
  - Useful when you have character URLs from other API responses

### 2. Character List Component (`src/components/CharacterList.jsx`)

- Implement `useEffect` to fetch characters when the component mounts
- Add loading state management
- Implement error handling
- Filter characters based on the `searchTerm` prop (case-insensitive search)
- Pass the `onCharacterSelect` callback to `CharacterCard` components

### 3. Character Card Component (`src/components/CharacterCard.jsx`)

- Display character name prominently
- Optionally display additional details like birth year, gender, etc.
- Make the card clickable to trigger the `onClick` callback

### 4. Character Detail Component (`src/components/CharacterDetail.jsx`)

- Display detailed character information:
  - Name
  - Height
  - Mass
  - Birth Year
  - Gender
  - Eye Color
  - Hair Color
  - Skin Color
- **Bonus**: Fetch and display the films this character appeared in (the API returns film URLs in the `films` array)

### 5. App Component (`src/App.jsx`)

- The search functionality is already wired up, but you may want to enhance it
- Ensure character selection works properly

## 🎨 Styling

The project includes a modern, dark-themed UI with Star Wars-inspired golden accents. Feel free to enhance the styling or make it your own, but the current design should work well as a starting point.

## 📚 API Documentation

The Star Wars API (SWAPI) documentation can be found at: https://swapi.dev/documentation

### Key Endpoints:
- **Get all people**: `GET https://swapi.dev/api/people/`
- **Get person by ID**: `GET https://swapi.dev/api/people/{id}/`
- **Get person by URL**: `GET {full_url}`

### Response Format:
```json
{
  "name": "Luke Skywalker",
  "height": "172",
  "mass": "77",
  "hair_color": "blond",
  "skin_color": "fair",
  "eye_color": "blue",
  "birth_year": "19BBY",
  "gender": "male",
  "homeworld": "https://swapi.dev/api/planets/1/",
  "films": [
    "https://swapi.dev/api/films/1/",
    "https://swapi.dev/api/films/2/",
    ...
  ],
  "species": [],
  "vehicles": [...],
  "starships": [...],
  "created": "2014-12-09T13:50:51.644000Z",
  "edited": "2014-12-20T21:17:56.891000Z",
  "url": "https://swapi.dev/api/people/1/"
}
```

## ✅ Success Criteria

Your implementation should:

1. ✅ Successfully fetch and display a list of Star Wars characters
2. ✅ Allow users to search/filter characters by name
3. ✅ Display detailed information when a character is selected
4. ✅ Show loading states during API calls
5. ✅ Handle errors gracefully (network errors, API errors, etc.)
6. ✅ Have a responsive, visually appealing UI
7. ✅ Be well-structured and maintainable code

## 🎁 Bonus Features (Optional)

- Implement pagination to load all characters (not just the first page)
- Fetch and display film names in the character detail view
- Add debouncing to the search input for better performance
- Add character images (you may need to use a different API or placeholder images)
- Implement caching to avoid redundant API calls
- Add unit tests for your components
- Add TypeScript types/interfaces

## 💡 Tips

- Read the TODO comments in the code - they'll guide you on what needs to be implemented
- Test your implementation with different search terms
- Handle edge cases (empty results, API errors, etc.)
- The API may be slow at times - make sure loading states are visible
- Some character fields might be "unknown" or "n/a" - handle these gracefully

## 🐛 Troubleshooting

- **CORS errors**: SWAPI should work without CORS issues, but if you encounter any, check your network tab
- **API rate limiting**: SWAPI is free but may have rate limits. If you hit limits, wait a moment and try again
- **Pagination**: The API returns 10 results per page by default. The `next` field in the response contains the URL for the next page

## 📝 Notes

- Focus on functionality first, then polish the UI
- Write clean, readable code
- Use React best practices (hooks, proper state management, etc.)
- Comments are welcome but not required for simple code

Good luck! May the Force be with you! ⭐

