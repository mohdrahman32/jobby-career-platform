import {Link} from 'react-router-dom'
import {
  FaStar,
  FaMapMarkerAlt,
  FaBriefcase,
  FaArrowUp,
} from 'react-icons/fa'
import './index.css'

const JobItem = ({job}) => (
  <li className="job-item">
    <Link to={`/jobs/${job.id}`} className="job-item-link">
      <div className="job-card-glow" />

      <div className="job-card-header">
        <div className="job-company">
          <div className="company-logo-wrapper">
            <img
              src={job.company_logo_url}
              alt="company logo"
              className="company-logo"
            />
          </div>

          <div className="job-heading">
            <h1 className="job-title">{job.title}</h1>

            <div className="rating">
              <FaStar />
              <span>{job.rating}</span>
            </div>
          </div>
        </div>

        <div className="job-open-icon">
          <FaArrowUp />
        </div>
      </div>

      <div className="job-meta-row">
        <div className="job-meta">
          <span className="job-meta-icon">
            <FaMapMarkerAlt />
          </span>

          <div>
            <small>LOCATION</small>
            <span>{job.location}</span>
          </div>
        </div>

        <div className="job-meta">
          <span className="job-meta-icon">
            <FaBriefcase />
          </span>

          <div>
            <small>WORK TYPE</small>
            <span>{job.employment_type}</span>
          </div>
        </div>

        <div className="job-package-wrapper">
          <small>PACKAGE</small>
          <p className="job-package">{job.package_per_annum}</p>
        </div>
      </div>

      <div className="job-divider" />

      <div className="job-description-section">
        <div className="description-heading-row">
          <h2 className="job-description-heading">Description</h2>
          <span className="description-line" />
        </div>

        <p className="job-description">{job.job_description}</p>
      </div>

      <div className="job-card-footer">
        <span>VIEW OPPORTUNITY</span>

        <span className="footer-arrow">
          <FaArrowUp />
        </span>
      </div>
    </Link>
  </li>
)

export default JobItem