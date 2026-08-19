import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {
  FiLogOut,
  FiBriefcase,
  FiHome,
  FiArrowUpRight,
} from 'react-icons/fi'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  const currentPath = props.location.pathname

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-link" aria-label="Jobby Home">
          <div className="brand-mark">
            <span className="brand-mark-dot" />
            <span className="brand-mark-line" />
          </div>

          <div className="brand-copy">
            <span className="brand-name">JOBBY</span>
            <span className="brand-tagline">CAREER INTELLIGENCE</span>
          </div>
        </Link>

        <nav className="desktop-navigation" aria-label="Main navigation">
          <Link
            to="/"
            className={`nav-link ${
              currentPath === '/' ? 'active-nav-link' : ''
            }`}
          >
            <span className="nav-icon-wrapper">
              <FiHome className="nav-icon" />
            </span>

            <span>Home</span>

            {currentPath === '/' && <span className="nav-active-dot" />}
          </Link>

          <Link
            to="/jobs"
            className={`nav-link ${
              currentPath.startsWith('/jobs') ? 'active-nav-link' : ''
            }`}
          >
            <span className="nav-icon-wrapper">
              <FiBriefcase className="nav-icon" />
            </span>

            <span>Jobs</span>

            {currentPath.startsWith('/jobs') && (
              <span className="nav-active-dot" />
            )}
          </Link>
        </nav>

        <button
          type="button"
          className="logout-button"
          onClick={onClickLogout}
        >
          <span>Logout</span>

          <span className="logout-icon-wrapper">
            <FiLogOut className="logout-icon" />
          </span>
        </button>
      </div>

      <div className="header-bottom-glow" />
    </header>
  )
}

export default withRouter(Header)