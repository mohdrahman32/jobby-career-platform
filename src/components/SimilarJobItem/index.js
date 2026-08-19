import {Link} from 'react-router-dom'
import {
  FaStar,
  FaMapMarkerAlt,
  FaBriefcase,
  FaArrowUp,
} from 'react-icons/fa'
import './index.css'

const SimilarJobItem = ({job}) => (
  <li className="similar-job-item">
    <Link to={`/jobs/${job.id}`} className="similar-job-link">
      <div className="similar-card-glow" />

      <div className="similar-top">
        <div className="similar-logo-wrapper">
          <img
            src={job.company_logo_url}
            alt="similar job company logo"
            className="similar-logo"
          />
        </div>

        <div className="similar-heading">
          <h3>{job.title}</h3>

          <div className="similar-rating">
            <FaStar />
            <span>{job.rating}</span>
          </div>
        </div>

        <span className="similar-arrow">
          <FaArrowUp />
        </span>
      </div>

      <div className="similar-description-header">
        <span>Description</span>
        <span className="similar-description-line" />
      </div>

      <p className="similar-description">
        {job.job_description}
      </p>

      <div className="similar-meta">
        <span>
          <FaMapMarkerAlt />
          {job.location}
        </span>

        <span>
          <FaBriefcase />
          {job.employment_type}
        </span>
      </div>

      <div className="similar-footer">
        <span>EXPLORE ROLE</span>
        <span className="similar-footer-dot" />
      </div>
    </Link>
  </li>
)

export default SimilarJobItem