import {FiSearch, FiSliders} from 'react-icons/fi'
import './index.css'

const NoJobsView = () => (
  <div className="no-jobs-container">
    <div className="no-jobs-orbit no-jobs-orbit-one" />
    <div className="no-jobs-orbit no-jobs-orbit-two" />

    <div className="no-jobs-icon-wrapper">
      <div className="no-jobs-icon">
        <FiSearch />
      </div>

      <span className="no-jobs-icon-dot" />
    </div>

    <div className="no-jobs-content">
      <span className="no-jobs-kicker">
        <FiSliders />
        SEARCH RESULT / 00
      </span>

      <h1 className="no-jobs-heading">No jobs found.</h1>

      <p className="no-jobs-description">
        We could not find any jobs matching your current filters. Try
        adjusting your search and explore again.
      </p>
    </div>

    <div className="no-jobs-status">
      <span className="no-jobs-status-dot" />
      <span>NO MATCHING OPPORTUNITIES</span>
    </div>
  </div>
)

export default NoJobsView