import {
  MdAttachMoney,
  MdPercent,
  MdLink,
  MdHourglassBottom,
  MdPaid,
  MdAccountBalanceWallet,
  MdGroups,
  MdSwapHoriz,
} from 'react-icons/md'

import './index.css'

const iconList = {
  balance: <MdAttachMoney />,
  discountPct: <MdPercent />,
  totalRef: <MdLink />,
  discountAmt: <MdHourglassBottom />,
  commissionAmt: <MdPaid />,
  totalEarn: <MdAccountBalanceWallet />,
  commissionDisc: <MdGroups />,
  bankTransfer: <MdSwapHoriz />,
}

const MetricCard = props => {
  const {details} = props
  const {id, label, value} = details

  return (
    <div className="metric-card">
      <div className="icon-container">
        {iconList[id]}
      </div>

      <h2 className="metric-value">{value}</h2>

      <p className="metric-label">{label}</p>
    </div>
  )
}

export default MetricCard