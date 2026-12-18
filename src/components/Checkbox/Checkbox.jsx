import '../../styles/components/choice.css'

function Checkbox({
  size = 'medium',
  invalid = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'checkbox',
    `checkbox--${size}`,
    invalid ? 'checkbox--invalid' : '',
    disabled ? 'checkbox--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <label className={classes}>
      <input
        type="checkbox"
        className="checkbox__input"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        {...props}
      />
      <span className="checkbox__box" aria-hidden="true" />
      {children && <span className="checkbox__label">{children}</span>}
    </label>
  )
}

export default Checkbox
