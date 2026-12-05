import '../styles/Button.css'

function Button({ children, type = 'button', className = '', ...rest }) {
    console.log("Im inside button")
    return (
        <button type={type} className={`btn-retro ${className}`.trim()} {...rest}>
            {children}
        </button>
    )
}

export default Button
