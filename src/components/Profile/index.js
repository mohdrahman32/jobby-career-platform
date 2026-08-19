import {FiUser, FiArrowUpRight} from 'react-icons/fi'
import './index.css'

const Profile = ({profile, onRetry}) => {
  if (!profile) {
    return (
      <div className="profile-failure">
        <div className="profile-failure-icon">
          <FiUser />
        </div>

        <p>Profile unavailable</p>

        <button type="button" className="retry-button" onClick={onRetry}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="profile-card">
      <div className="profile-card-glow" />

      <div className="profile-card-top">
        <span className="profile-card-label">YOUR PROFILE</span>

        <span className="profile-card-number">01</span>
      </div>

      <div className="profile-image-wrapper">
        <div className="profile-image-ring" />

        <img
          src={profile.profile_image_url}
          alt="profile"
          className="profile-image"
        />

        <span className="profile-online-dot" />
      </div>

      <div className="profile-content">
        <span className="profile-role-label">JOB SEEKER</span>

        <h1 className="profile-name">{profile.name}</h1>

        <p className="profile-bio">{profile.short_bio}</p>
      </div>

      <div className="profile-card-bottom">
        <span>CAREER PROFILE</span>

        <FiArrowUpRight />
      </div>
    </div>
  )
}

export default Profile