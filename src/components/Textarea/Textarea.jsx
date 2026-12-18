import '../../styles/components/form.css'

function Textarea({
  size = 'medium',
  invalid = false,
  disabled = false,
  fullWidth = false,
  rows = 4,
  className = '',
  ...props
}) {
  const classes = [
    'textarea',
    `textarea--${size}`,
    invalid ? 'textarea--invalid' : '',
    fullWidth ? 'textarea--full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <textarea
      rows={rows}
      className={classes}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}

export default Textarea
