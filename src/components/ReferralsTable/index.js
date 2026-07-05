import { Component } from 'react'
import {Link} from 'react-router-dom'

import './index.css'

class ReferralsTable extends Component {
    state = {
        searchInput: '',
        currentPage: 1,
        rowsPerPage: 10,
    }

    onChangeSearch = event => {
        this.setState({
            searchInput: event.target.value,
            currentPage: 1,
        })
    }

    onNextPage = () => {
        const { currentPage } = this.state
        const { referrals } = this.props

        if (currentPage < Math.ceil(referrals.length / 10)) {
            this.setState({
                currentPage: currentPage + 1,
            })
        }
    }

    onPrevPage = () => {
        const { currentPage } = this.state

        if (currentPage > 1) {
            this.setState({
                currentPage: currentPage - 1,
            })
        }
    }

    render() {
        const { referrals } = this.props

        const {
            searchInput,
            currentPage,
            rowsPerPage,
        } = this.state

        const filteredList = referrals.filter(each =>
            each.name.toLowerCase().includes(searchInput.toLowerCase()) ||
            each.serviceName.toLowerCase().includes(searchInput.toLowerCase())
        )

        const indexOfLast = currentPage * rowsPerPage

        const indexOfFirst = indexOfLast - rowsPerPage

        const currentRows = filteredList.slice(
            indexOfFirst,
            indexOfLast,
        )

        const totalPages = Math.ceil(
            filteredList.length / rowsPerPage,
        )

        return (
            <div className="table-container">

                <h2 className="table-heading">
                    All Referrals
                </h2>

                <div className="table-top">
                    <label>Search</label>
                    <input
                        type="search"
                        placeholder="Name or service"
                        value={searchInput}
                        onChange={this.onChangeSearch}
                        className="search-input"
                    />

                </div>

                <table className="referral-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Service</th>
                            <th>Date</th>
                            <th>Profit</th>
                        </tr>
                    </thead>
                    <tbody>

                        {currentRows.map(each => (
                            <tr key={each.id}>

                                <td>
                                    <Link
                                        className="referral-link"
                                        to={`/referrals/${each.id}`}
                                    >
                                        {each.name}
                                    </Link>
                                </td>

                                <td>{each.serviceName}</td>

                                <td>{each.date}</td>

                                <td className="profit">
                                    {each.profit}
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

                <div className="pagination">

                    <button
                        type="button"
                        onClick={this.onPrevPage}
                    >
                        Previous
                    </button>

                    <p>
                        {currentPage} / {totalPages}
                    </p>

                    <button
                        type="button"
                        onClick={this.onNextPage}
                    >
                        Next
                    </button>

                </div>

            </div>
        )
    }
}

export default ReferralsTable