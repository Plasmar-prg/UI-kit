import '../../styles/components/switch.css'

function Switch({
  size = 'medium',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'switch',
    `switch--${size}`,
    disabled ? 'switch--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <label className={classes}>
      <input
        type="checkbox"
        role="switch"
        className="switch__input"
        disabled={disabled}
        {...props}
      />
      <span className="switch__track" aria-hidden="true" />
      {children && <span className="switch__label">{children}</span>}
    </label>
  )
}

export default Switch
