import '../../styles/components/spinner.css'

function Spinner({
  size = 'medium',
  label = 'Загрузка',
  className = '',
  ...props
}) {
  const classes = ['spinner', `spinner--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      className={classes}
      role="status"
      aria-label={label}
      {...props}
    />
  )
}

export default Spinner
