import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'
import {FiSliders, FiBriefcase} from 'react-icons/fi'

import Header from '../Header'
import Loader from '../Loader'
import FailureView from '../FailureView'
import NoJobsView from '../NoJobsView'
import Profile from '../Profile'
import Filters from '../Filters'
import JobItem from '../JobItem'
import './index.css'

class Jobs extends Component {
  state = {
    profile: null,
    profileStatus: 'loading',
    jobs: [],
    jobsStatus: 'loading',
    searchInput: '',
    selectedEmploymentTypes: [],
    selectedSalary: '',
  }

  componentDidMount() {
    this.getProfile()
    this.getJobs()
  }

  getAuthHeaders = () => ({
    Authorization: `Bearer ${Cookies.get('jwt_token')}`,
  })

  getProfile = async () => {
    this.setState({profileStatus: 'loading'})

    try {
      const response = await fetch('https://apis.ccbp.in/profile', {
        headers: this.getAuthHeaders(),
      })

      if (!response.ok) {
        throw new Error('Profile request failed')
      }

      const data = await response.json()

      this.setState({
        profile: data.profile_details,
        profileStatus: 'success',
      })
    } catch (error) {
      this.setState({profileStatus: 'failure'})
    }
  }

  getJobs = async () => {
    this.setState({jobsStatus: 'loading'})

    const {searchInput, selectedEmploymentTypes, selectedSalary} = this.state

    const employmentType = selectedEmploymentTypes.join(',')

    const queryParams = new URLSearchParams({
      employment_type: employmentType,
      minimum_package: selectedSalary,
      search: searchInput,
    })

    try {
      const response = await fetch(
        `https://apis.ccbp.in/jobs?${queryParams.toString()}`,
        {
          headers: this.getAuthHeaders(),
        },
      )

      if (!response.ok) {
        throw new Error('Jobs request failed')
      }

      const data = await response.json()

      this.setState({
        jobs: data.jobs,
        jobsStatus: 'success',
      })
    } catch (error) {
      this.setState({
        jobsStatus: 'failure',
      })
    }
  }

  onSearchInputChange = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  onSearch = event => {
    event.preventDefault()
    this.getJobs()
  }

  onEmploymentTypeChange = event => {
    const {value, checked} = event.target

    this.setState(
      previousState => {
        const updatedTypes = checked
          ? [...previousState.selectedEmploymentTypes, value]
          : previousState.selectedEmploymentTypes.filter(
              item => item !== value,
            )

        return {
          selectedEmploymentTypes: updatedTypes,
        }
      },
      this.getJobs,
    )
  }

  onSalaryChange = event => {
    this.setState(
      {
        selectedSalary: event.target.value,
      },
      this.getJobs,
    )
  }

  renderProfile = () => {
    const {profileStatus, profile} = this.state

    if (profileStatus === 'loading') {
      return (
        <div className="jobs-profile-loading">
          <Loader />
        </div>
      )
    }

    if (profileStatus === 'failure') {
      return (
        <div className="profile-error">
          <div className="profile-error-icon">
            <FiBriefcase />
          </div>

          <p>Unable to load profile</p>

          <button
            type="button"
            className="retry-button"
            onClick={this.getProfile}
          >
            Retry
          </button>
        </div>
      )
    }

    return <Profile profile={profile} />
  }

  renderJobs = () => {
    const {jobsStatus, jobs} = this.state

    if (jobsStatus === 'loading') {
      return (
        <div className="jobs-state-container">
          <Loader />
        </div>
      )
    }

    if (jobsStatus === 'failure') {
      return (
        <div className="jobs-state-container">
          <FailureView onRetry={this.getJobs} />
        </div>
      )
    }

    if (jobs.length === 0) {
      return (
        <div className="jobs-state-container">
          <NoJobsView />
        </div>
      )
    }

    return (
      <ul className="jobs-list">
        {jobs.map(job => (
          <JobItem key={job.id} job={job} />
        ))}
      </ul>
    )
  }

  render() {
    const {
      searchInput,
      selectedEmploymentTypes,
      selectedSalary,
    } = this.state

    const {employmentTypesList, salaryRangesList} = this.props

    return (
      <div className="jobs-page page-reveal">
        <Header />

        <main className="jobs-container">
          <section className="jobs-page-heading">
            <div>
              <span className="jobs-eyebrow">
                <span className="jobs-eyebrow-dot" />
                OPPORTUNITY DISCOVERY
              </span>

              <h1>
                Find your next
                <br />
                <span className="gradient-text">great opportunity.</span>
              </h1>

              <p>
                Explore roles that match your skills, ambition, and career
                direction.
              </p>
            </div>

            <div className="jobs-heading-mark">
              <span>JOBBY</span>
              <strong>01</strong>
            </div>
          </section>

          <form className="search-container" onSubmit={this.onSearch}>
            <div className="search-leading-icon">
              <FaSearch />
            </div>

            <input
              type="search"
              placeholder="Search by role, skill, or company..."
              value={searchInput}
              onChange={this.onSearchInputChange}
              className="search-input"
            />

            <button
              type="submit"
              data-testid="searchButton"
              className="search-button"
              aria-label="search"
            >
              <span>Search</span>
              <FaSearch />
            </button>
          </form>

          <div className="mobile-profile">
            <div className="section-label">
              <FiBriefcase />
              <span>YOUR PROFILE</span>
            </div>

            {this.renderProfile()}
          </div>

          <div className="mobile-filters">
            <div className="section-label">
              <FiSliders />
              <span>FILTER OPPORTUNITIES</span>
            </div>

            <Filters
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
              selectedEmploymentTypes={selectedEmploymentTypes}
              selectedSalary={selectedSalary}
              onEmploymentTypeChange={this.onEmploymentTypeChange}
              onSalaryChange={this.onSalaryChange}
            />
          </div>

          <div className="jobs-layout">
            <aside className="jobs-sidebar">
              <div className="sidebar-section">
                <div className="section-label">
                  <FiBriefcase />
                  <span>YOUR PROFILE</span>
                </div>

                <div className="desktop-profile">
                  {this.renderProfile()}
                </div>
              </div>

              <div className="sidebar-section filters-section">
                <div className="section-label">
                  <FiSliders />
                  <span>FILTER OPPORTUNITIES</span>
                </div>

                <Filters
                  employmentTypesList={employmentTypesList}
                  salaryRangesList={salaryRangesList}
                  selectedEmploymentTypes={selectedEmploymentTypes}
                  selectedSalary={selectedSalary}
                  onEmploymentTypeChange={this.onEmploymentTypeChange}
                  onSalaryChange={this.onSalaryChange}
                />
              </div>
            </aside>

            <section className="jobs-content">
              <div className="jobs-results-header">
                <div>
                  <span className="results-kicker">AVAILABLE ROLES</span>
                  <h2>Opportunities</h2>
                </div>

                <div className="results-decoration">
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              {this.renderJobs()}
            </section>
          </div>
        </main>
      </div>
    )
  }
}

export default Jobs