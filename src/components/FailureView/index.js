import {FiAlertTriangle, FiRefreshCw} from 'react-icons/fi'
import './index.css'

const FailureView = ({onRetry}) => (
  <div className="failure-container">
    <div className="failure-orbit failure-orbit-one" />
    <div className="failure-orbit failure-orbit-two" />

    <div className="failure-icon-wrapper">
      <div className="failure-icon">
        <FiAlertTriangle />
      </div>

      <span className="failure-pulse" />
    </div>

    <div className="failure-content">
      <span className="failure-kicker">SYSTEM / 404</span>

      <h1 className="failure-heading">Something went wrong.</h1>

      <p className="failure-description">
        We cannot seem to find the page you are looking for.
      </p>

      <button type="button" className="retry-button" onClick={onRetry}>
        <FiRefreshCw />
        <span>Try Again</span>
      </button>
    </div>

    <div className="failure-status">
      <span className="status-indicator" />
      <span>CONNECTION INTERRUPTED</span>
    </div>
  </div>
)

export default FailureView