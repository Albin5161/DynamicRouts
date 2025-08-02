import "./Error.css"


const Error = () => {
    return (
        <div className="er-container">
            <img
                src="/404.svg"
                className="error-image"
            />
            <h1 className="er-code">Pay 500 to view this page.</h1>
            <p className="er-message">😂 Page not found 🥹</p>
        </div>
    )
}

export default Error