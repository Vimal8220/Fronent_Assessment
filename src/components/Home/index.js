import { Component } from 'react'
import Cookies from 'js-cookie'

import Header from '../Header'
import MetricCard from '../MetricCard'
import ServiceSummary from '../ServiceSummary'
import ReferFriend from '../ReferFriend'
import ReferralsTable from '../ReferralsTable'

import './index.css'

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    inProgress: 'IN_PROGRESS',
}

class Home extends Component {
    state = {
        dashboardData: {},
        apiStatus: apiStatusConstants.initial,
    }

    componentDidMount() {
        this.getDashboardData()
    }

    getDashboardData = async () => {
        this.setState({
            apiStatus: apiStatusConstants.inProgress,
        })

        const jwtToken = Cookies.get('jwt_token')

        const apiUrl =
            'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

        const options = {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
        }

        const response = await fetch(apiUrl, options)

        const data = await response.json()

        console.log(data)

        if (response.ok) {
            this.setState({
                dashboardData: data.data,
                apiStatus: apiStatusConstants.success,
            })
        } else {
            this.setState({
                apiStatus: apiStatusConstants.failure,
            })
        }
    }

    renderLoadingView = () => (
        <div className="loader-container">
            <p>Loading...</p>
        </div>
    )

    renderFailureView = () => (
        <div className="failure-container">
            <h2>Something went wrong</h2>

            <button type="button" onClick={this.getDashboardData}>
                Retry
            </button>
        </div>
    )

    renderSuccessView = () => {
        const { dashboardData } = this.state

        const { metrics, serviceSummary, referral, referrals } = dashboardData

        return (
            <>
                <div className="dashboard-header">
                    <h1 className="dashboard-heading">Referral Dashboard</h1>

                    <p className="dashboard-description">
                        Track your referrals, earnings and partner activity in one place.
                    </p>
                </div>

                <div className="overview-card">
                    <h2 className="overview-heading">Overview</h2>

                    <div className="metrics-grid">
                        {metrics.map(eachMetric => (
                            <MetricCard
                                key={eachMetric.id}
                                details={eachMetric}
                            />
                        ))}
                    </div>
                </div>
                <ServiceSummary
                    details={serviceSummary}
                />
                <ReferFriend details={referral}/>
                <ReferralsTable referrals={referrals} />
            </>
        )
    }

    renderDashboard = () => {
        const { apiStatus } = this.state

        switch (apiStatus) {
            case apiStatusConstants.success:
                return this.renderSuccessView()

            case apiStatusConstants.failure:
                return this.renderFailureView()

            case apiStatusConstants.inProgress:
                return this.renderLoadingView()

            default:
                return null
        }
    }

    render() {
        return (
            <>
                <Header />

                <div className="home-container">
                    {this.renderDashboard()}
                </div>
            </>
        )
    }
}

export default Home