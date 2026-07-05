import { Switch, Route,Redirect } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginForm from './components/LoginForm'
import Home from './components/Home'
import ReferralDetails from './components/ReferralDetails'
import NotFound from './components/NotFound'
import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/login" component={LoginForm} />
    <ProtectedRoute exact path="/" component={Home} />
    <ProtectedRoute
      exact
      path="/referrals/:id"
      component={ReferralDetails}
    />
    <Route path="/not-found" component={NotFound} />
      <Redirect to="not-found" />
  </Switch>
)

export default App