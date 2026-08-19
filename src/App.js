import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './App.css'
import Login from './components/Login'
import Home from './components/Home'
import Jobs from './components/Jobs'
import JobItemDetails from './components/JobItemDetails'
import NotFound from './components/NotFound'

const employmentTypesList = [
  {employmentTypeId: 'FULLTIME', label: 'Full Time'},
  {employmentTypeId: 'PARTTIME', label: 'Part Time'},
  {employmentTypeId: 'FREELANCE', label: 'Freelance'},
  {employmentTypeId: 'INTERNSHIP', label: 'Internship'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const ProtectedRoute = props => {
  const token = Cookies.get('jwt_token')
  if (!token) {
    return <Redirect to="/login" />
  }
  return <Route {...props} />
}

const PublicRoute = props => {
  const token = Cookies.get('jwt_token')
  if (token) {
    return <Redirect to="/" />
  }
  return <Route {...props} />
}

class App extends Component {
  render() {
    return (
      <Switch>
        <PublicRoute exact path="/login" component={Login} />
        <ProtectedRoute exact path="/" component={Home} />
        <ProtectedRoute
          exact
          path="/jobs"
          render={props => (
            <Jobs
              {...props}
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
            />
          )}
        />
        <ProtectedRoute exact path="/jobs/:id" component={JobItemDetails} />
        <Route exact path="/not-found" component={NotFound} />
        <Redirect to="/not-found" />
      </Switch>
    )
  }
}

export default App
