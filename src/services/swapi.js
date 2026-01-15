const BASE_URL = 'https://swapi.info/api'

/**
 * Fetches all characters from the Star Wars API
 * Note: SWAPI uses pagination, so you may need to handle multiple pages
 * @returns {Promise<Array>} Array of character objects
 */
export async function fetchAllCharacters() {
  // TODO: Implement fetching all characters from SWAPI
  // The endpoint is: https://swapi.info/api/people/
  // Note: The API returns paginated results with a 'next' field
  // You may want to fetch all pages or just the first page for simplicity
  
  try {
    // Your implementation here
    throw new Error('fetchAllCharacters not implemented')
  } catch (error) {
    console.error('Error fetching characters:', error)
    throw error
  }
}

/**
 * Fetches a single character by ID
 * @param {number} id - The character ID
 * @returns {Promise<Object>} Character object
 */
export async function fetchCharacterById(id) {
  // TODO: Implement fetching a single character by ID
  // The endpoint is: https://swapi.info/api/people/{id} (trailing slash optional)
  
  try {
    // Your implementation here
    throw new Error('fetchCharacterById not implemented')
  } catch (error) {
    console.error('Error fetching character:', error)
    throw error
  }
}

/**
 * Fetches a character by URL (useful when character URLs are in other responses)
 * @param {string} url - The character URL
 * @returns {Promise<Object>} Character object
 */
export async function fetchCharacterByUrl(url) {
  // TODO: Implement fetching a character by URL
  // This is useful when you have a character URL from another API response
  
  try {
    // Your implementation here
    throw new Error('fetchCharacterByUrl not implemented')
  } catch (error) {
    console.error('Error fetching character by URL:', error)
    throw error
  }
}

/**
 * Helper function to extract character ID from SWAPI URL
 * @param {string} url - SWAPI character URL
 * @returns {number|null} Character ID or null if invalid
 */
export function extractCharacterId(url) {
  // This is a helper function - you can use it if needed
  // Handles URLs with or without trailing slashes (swapi.info vs swapi.dev format)
  const match = url.match(/\/people\/(\d+)\/?/)
  return match ? parseInt(match[1], 10) : null
}

