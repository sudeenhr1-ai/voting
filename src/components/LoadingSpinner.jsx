import { Loader } from 'lucide-react'

const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <Loader size={40} className="spinner" />
        <p>{message}</p>
      </div>
    </div>
  )
}

export default LoadingSpinner