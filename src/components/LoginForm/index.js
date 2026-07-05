import { Component } from "react"
import { Redirect } from "react-router-dom"
import Cookies from "js-cookie"
import "./index.css"

class LoginForm extends Component {

    state = {
        useremail: '',
        password: '',
        showSubmitError: false,
        errorMsg: ''
    }

    onChangeUseremail = event => {
        this.setState({ useremail: event.target.value })
    }

    onChangePassword = event => {
        this.setState({ password: event.target.value })
    }

    onSuccess = jwtToken => {
        console.log("Received token:", jwtToken)
        const { history } = this.props
        Cookies.set("jwt_token", jwtToken, { expires: 30 })
        console.log("Cookie:", Cookies.get("jwt_token"))
        history.replace("/")
    }

    onFailure = errorMsg => {
        console.log(errorMsg)
        this.setState({ showSubmitError: true, errorMsg })
    }

    onSubmitForm = async event => {
        event.preventDefault()
        const { useremail, password } = this.state
        const userdetails = {
            email: useremail,
            password
        }
        const apiurl = "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin"
        const options = {
            method: "POST",
            body: JSON.stringify(userdetails)
        }
        const response = await fetch(apiurl, options)
        const data = await response.json()
        
        if (response.ok) {
            this.onSuccess(data.data.token)
        }
        else {
            // console.log(data.message)
            this.onFailure(data.message)
        }
    }

    renderUseremailField = () => {
        const { useremail } = this.state
        return (
            <>
                <label className="input-label" htmlFor="useremail"
                >Email</label>
                <input id="useremail" className="useremail-input-field" type="email" value={useremail} onChange={this.onChangeUseremail}
                />
            </>
        )
    }

    renderPasswordField = () => {
        const { password } = this.state
        return (
            <>
                <label className="input-label" htmlFor="password"
                >Password</label>
                <input id="password" className="password-input-field" type="password" value={password} onChange={this.onChangePassword}
                />
            </>
        )
    }

    render() {
        const { showSubmitError, errorMsg } = this.state
        // console.log(showSubmitError, errorMsg)
        const jwtToken = Cookies.get('jwt_token')

        if (jwtToken !== undefined) {
            return <Redirect to="/" />
        } 
        return (
            <div className="login-form-container">
                <div className="login-cart">
                    <h1 className="brand-name">Go Bussiness</h1>
                    <p>Sign in to open your referral dashboard</p>
                    <form className="form-container" onSubmit={this.onSubmitForm}>
                        <div className="input-container">{this.renderUseremailField()}</div>
                        <div className="input-container">{this.renderPasswordField()}</div>
                        <button type="submit" className="signin-button">
                            Sign in
                        </button>
                        {showSubmitError && <p className="error-message">*{errorMsg}</p>}
                    </form>
                </div>
            </div>
        )
    }
}

export default LoginForm