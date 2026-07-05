import './index.css'

const ServiceSummary = props => {
  const {details} = props

  const {
    service,
    yourReferrals,
    activeReferrals,
    totalRefEarnings,
  } = details

  return (
    <div className="summary-section">
      <h2 className="summary-heading">Service Summary</h2>

      <div className="summary-grid">
        <div className="summary-card">
          <p className="summary-title">SERVICE</p>
          <h3 className="summary-value service-name">
            {service}
          </h3>
        </div>

        <div className="summary-card">
          <p className="summary-title">YOUR REFERRALS</p>
          <h3 className="summary-value">
            {yourReferrals}
          </h3>
        </div>

        <div className="summary-card">
          <p className="summary-title">ACTIVE REFERRALS</p>
          <h3 className="summary-value">
            {activeReferrals}
          </h3>
        </div>

        <div className="summary-card">
          <p className="summary-title">
            TOTAL REF. EARNINGS
          </p>

          <h3 className="summary-value">
            {totalRefEarnings}
          </h3>
        </div>
      </div>
    </div>
  )
}

export default ServiceSummary