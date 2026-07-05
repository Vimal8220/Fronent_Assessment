import {Component} from 'react'

import Cookies from 'js-cookie'

import Header from '../Header'
// import { Redirect } from 'react-router-dom'

import './index.css'

class ReferralDetails extends Component {
  state = {
    details: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getReferralDetails()
  }

  getReferralDetails = async () => {
    const {match} = this.props

    const {id} = match.params

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const apiUrl =
      `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals/?id=${id}`

    const response = await fetch(apiUrl, options)

    const data = await response.json()
    console.log(data)

    if (response.ok) {
      this.setState({
        details: data.data.referrals[0],
        isLoading: false,
      })
    }
  }

  renderDetails = () => {
    const {details} = this.state

    return (
      <div className="details-card">

        <div className="details-header">

          <h1>{details.name}</h1>

          <span className="service-badge">
            {details.serviceName}
          </span>

        </div>

        <div className="detail-row">

          <p>Referral ID</p>

          <h3>{details.id}</h3>

        </div>

        <div className="detail-row">

          <p>Name</p>

          <h3>{details.name}</h3>

        </div>

        <div className="detail-row">

          <p>Service Name</p>

          <h3>{details.serviceName}</h3>

        </div>

        <div className="detail-row">

          <p>Date</p>

          <h3>{details.date}</h3>

        </div>

        <div className="detail-row">

          <p>Profit</p>

          <h3>{details.profit}</h3>

        </div>

      </div>
    )
  }

  render() {
    const {history} = this.props

    return (
      <>
        <Header />

        <div className="details-container">

          <button
            className="back-btn"
            onClick={() => history.replace("/")}
          >
            ← Back to Dashboard
          </button>

          <h1 className="page-heading">
            Referral Details
          </h1>

          <p className="page-description">
            Full information for this referral partner.
          </p>

          {this.renderDetails()}

        </div>
      </>
    )
  }
}

export default ReferralDetails