import './LoadingSpinner.css'

/**
 * LoadingSpinner Component
 * 
 * A simple loading indicator component
 */
function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p>Loading characters...</p>
    </div>
  )
}

export default LoadingSpinner

