import {Component} from 'react'
import Cookies from 'js-cookie'
import {
  FaStar,
  FaMapMarkerAlt,
  FaBriefcase,
} from 'react-icons/fa'
import {
  FiArrowUpRight,
  FiExternalLink,
  FiLayers,
} from 'react-icons/fi'

import Header from '../Header'
import Loader from '../Loader'
import FailureView from '../FailureView'
import SimilarJobItem from '../SimilarJobItem'
import './index.css'

class JobItemDetails extends Component {
  state = {
    jobDetails: null,
    similarJobs: [],
    status: 'loading',
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({status: 'loading'})

    const {id} = this.props.match.params

    try {
      const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${Cookies.get('jwt_token')}`,
        },
      })

      if (!response.ok) {
        throw new Error('Job details request failed')
      }

      const data = await response.json()

      this.setState({
        jobDetails: data.job_details,
        similarJobs: data.similar_jobs || [],
        status: 'success',
      })
    } catch (error) {
      this.setState({
        status: 'failure',
      })
    }
  }

  renderSuccess = () => {
    const {jobDetails, similarJobs} = this.state

    return (
      <div className="job-details-wrapper">
        <article className="job-details-card">
          <div className="details-card-glow" />

          <div className="job-details-header">
            <div className="details-company-logo-wrapper">
              <img
                src={jobDetails.company_logo_url}
                alt="job details company logo"
                className="details-company-logo"
              />
            </div>

            <div className="details-heading-content">
              <span className="details-kicker">FEATURED OPPORTUNITY</span>

              <h1 className="details-title">{jobDetails.title}</h1>

              <div className="details-rating">
                <FaStar />
                <span>{jobDetails.rating}</span>
                <span className="rating-label">COMPANY RATING</span>
              </div>
            </div>

            <div className="details-number">
              <span>JOB</span>
              <strong>01</strong>
            </div>
          </div>

          <div className="details-meta">
            <div className="details-meta-item">
              <span className="details-meta-icon">
                <FaMapMarkerAlt />
              </span>

              <div>
                <small>LOCATION</small>
                <span>{jobDetails.location}</span>
              </div>
            </div>

            <div className="details-meta-item">
              <span className="details-meta-icon">
                <FaBriefcase />
              </span>

              <div>
                <small>WORK TYPE</small>
                <span>{jobDetails.employment_type}</span>
              </div>
            </div>

            <div className="details-package">
              <small>PACKAGE</small>
              <strong>{jobDetails.package_per_annum}</strong>
            </div>
          </div>

          <div className="details-divider" />

          <section className="details-section">
            <div className="details-heading-row">
              <div>
                <span className="section-kicker">01 / ROLE OVERVIEW</span>
                <h2>Description</h2>
              </div>

              <a
                href={jobDetails.company_website_url}
                target="_blank"
                rel="noreferrer"
                className="visit-link"
              >
                <span>Visit Company</span>
                <FiExternalLink />
              </a>
            </div>

            <p className="details-description">
              {jobDetails.job_description}
            </p>
          </section>

          <section className="details-section">
            <div className="section-title-row">
              <div className="section-title-icon">
                <FiLayers />
              </div>

              <div>
                <span className="section-kicker">02 / REQUIREMENTS</span>
                <h2 className="section-title">Skills</h2>
              </div>
            </div>

            <ul className="skills-list">
              {jobDetails.skills.map(skill => (
                <li className="skill-item" key={skill.name}>
                  <div className="skill-image-wrapper">
                    <img
                      src={skill.image_url}
                      alt={skill.name}
                      className="skill-image"
                    />
                  </div>

                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="details-section life-section">
            <div className="section-title-row">
              <div className="section-title-icon">
                <FiArrowUpRight />
              </div>

              <div>
                <span className="section-kicker">03 / CULTURE</span>
                <h2 className="section-title">Life at Company</h2>
              </div>
            </div>

            <div className="life-company">
              <div className="life-company-content">
                <p>{jobDetails.life_at_company.description}</p>
              </div>

              <div className="life-company-image-wrapper">
                <img
                  src={jobDetails.life_at_company.image_url}
                  alt="life at company"
                  className="life-company-image"
                />

                <div className="life-image-overlay" />

                <span className="life-image-label">
                  INSIDE THE COMPANY
                </span>
              </div>
            </div>
          </section>

          <div className="details-bottom-bar">
            <span>JOBBY / OPPORTUNITY DETAILS</span>

            <span className="details-bottom-line" />

            <span>READY FOR THE NEXT MOVE?</span>
          </div>
        </article>

        <section className="similar-section">
          <div className="similar-heading-row">
            <div>
              <span className="similar-kicker">
                MORE LIKE THIS
              </span>

              <h2 className="similar-heading">Similar Jobs</h2>
            </div>

            <span className="similar-count">
              {similarJobs.length.toString().padStart(2, '0')} ROLES
            </span>
          </div>

          <ul className="similar-jobs-list">
            {similarJobs.map(job => (
              <SimilarJobItem key={job.id} job={job} />
            ))}
          </ul>
        </section>
      </div>
    )
  }

  render() {
    const {status} = this.state

    return (
      <div className="job-details-page page-reveal">
        <Header />

        <main className="job-details-container">
          {status === 'loading' && <Loader />}

          {status === 'failure' && (
            <FailureView onRetry={this.getJobDetails} />
          )}

          {status === 'success' && this.renderSuccess()}
        </main>
      </div>
    )
  }
}

export default JobItemDetails