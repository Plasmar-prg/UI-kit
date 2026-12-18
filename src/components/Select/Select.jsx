import '../../styles/components/form.css'

function Select({
  options = [],
  placeholder,
  size = 'medium',
  invalid = false,
  disabled = false,
  fullWidth = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'select',
    `select--${size}`,
    invalid ? 'select--invalid' : '',
    fullWidth ? 'select--full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <select
      className={classes}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {children ??
        options.map((option) => {
          const value = typeof option === 'string' ? option : option.value
          const label = typeof option === 'string' ? option : option.label
          const optionDisabled = typeof option === 'string' ? false : option.disabled
          return (
            <option key={value} value={value} disabled={optionDisabled}>
              {label}
            </option>
          )
        })}
    </select>
  )
}

export default Select
