import {FiLoader} from 'react-icons/fi'
import './index.css'

const LoaderComponent = () => (
  <div className="loader-container" data-testid="loader">
    <div className="loader-orbit">
      <div className="loader-orbit-dot" />
    </div>

    <div className="loader-core">
      <FiLoader />
    </div>

    <div className="loader-text">
      <span className="loader-status-dot" />
      <span>LOADING OPPORTUNITIES</span>
    </div>
  </div>
)

export default LoaderComponent