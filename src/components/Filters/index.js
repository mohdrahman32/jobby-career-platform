import {FiBriefcase, FiDollarSign} from 'react-icons/fi'
import './index.css'

const Filters = ({
  employmentTypesList,
  salaryRangesList,
  selectedEmploymentTypes,
  selectedSalary,
  onEmploymentTypeChange,
  onSalaryChange,
}) => (
  <aside className="filters-container">
    <div className="filter-group">
      <div className="filter-group-heading">
        <div className="filter-heading-icon">
          <FiBriefcase />
        </div>

        <div>
          <span className="filter-kicker">01 / WORK TYPE</span>
          <h2 className="filter-heading">Employment</h2>
        </div>
      </div>

      <ul className="filter-list">
        {employmentTypesList.map(item => (
          <li className="filter-item" key={item.employmentTypeId}>
            <input
              type="checkbox"
              id={item.employmentTypeId}
              value={item.employmentTypeId}
              checked={selectedEmploymentTypes.includes(
                item.employmentTypeId,
              )}
              onChange={onEmploymentTypeChange}
            />

            <label htmlFor={item.employmentTypeId}>
              <span className="custom-checkbox">
                <span className="checkbox-check" />
              </span>

              <span className="filter-label-text">{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>

    <div className="filter-divider" />

    <div className="filter-group">
      <div className="filter-group-heading">
        <div className="filter-heading-icon">
          <FiDollarSign />
        </div>

        <div>
          <span className="filter-kicker">02 / COMPENSATION</span>
          <h2 className="filter-heading">Salary Range</h2>
        </div>
      </div>

      <ul className="filter-list">
        {salaryRangesList.map(item => (
          <li className="filter-item" key={item.salaryRangeId}>
            <input
              type="radio"
              name="salary"
              id={item.salaryRangeId}
              value={item.salaryRangeId}
              checked={selectedSalary === item.salaryRangeId}
              onChange={onSalaryChange}
            />

            <label htmlFor={item.salaryRangeId}>
              <span className="custom-radio">
                <span className="radio-dot" />
              </span>

              <span className="filter-label-text">{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>

    <div className="filter-footer">
      <span className="filter-footer-line" />
      <span>REFINE YOUR SEARCH</span>
    </div>
  </aside>
)

export default Filters