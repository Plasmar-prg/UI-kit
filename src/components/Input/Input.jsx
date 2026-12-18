import '../../styles/components/form.css'

function Input({
  size = 'medium',
  invalid = false,
  disabled = false,
  fullWidth = false,
  type = 'text',
  className = '',
  ...props
}) {
  const classes = [
    'input',
    `input--${size}`,
    invalid ? 'input--invalid' : '',
    fullWidth ? 'input--full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <input
      type={type}
      className={classes}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}

export default Input
