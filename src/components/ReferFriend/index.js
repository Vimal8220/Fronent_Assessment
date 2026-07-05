import {Component} from 'react'

import './index.css'

class ReferFriend extends Component {
  state = {
    linkCopied: false,
    codeCopied: false,
  }

  onCopyLink = () => {
    const {details} = this.props

    navigator.clipboard.writeText(details.link)

    this.setState({linkCopied: true})

    setTimeout(() => {
      this.setState({linkCopied: false})
    }, 2000)
  }

  onCopyCode = () => {
    const {details} = this.props

    navigator.clipboard.writeText(details.code)

    this.setState({codeCopied: true})

    setTimeout(() => {
      this.setState({codeCopied: false})
    }, 2000)
  }

  render() {
    const {details} = this.props
    const {link, code} = details

    const {linkCopied, codeCopied} = this.state

    return (
      <div className="refer-container">
        <h2 className="refer-heading">
          Refer friends and earn more
        </h2>

        <div className="refer-grid">

          <div className="refer-box">

            <label className="refer-label">
              YOUR REFERRAL LINK
            </label>

            <div className="copy-container">

              <input
                className="refer-input"
                type="text"
                value={link}
                readOnly
              />

              <button
                className="copy-btn"
                type="button"
                onClick={this.onCopyLink}
              >
                {linkCopied ? 'Copied!' : 'Copy'}
              </button>

            </div>

          </div>

          <div className="refer-box">

            <label className="refer-label">
              YOUR REFERRAL CODE
            </label>

            <div className="copy-container">

              <input
                className="refer-input"
                type="text"
                value={code}
                readOnly
              />

              <button
                className="copy-btn"
                type="button"
                onClick={this.onCopyCode}
              >
                {codeCopied ? 'Copied!' : 'Copy'}
              </button>

            </div>

          </div>

        </div>
      </div>
    )
  }
}

export default ReferFriend