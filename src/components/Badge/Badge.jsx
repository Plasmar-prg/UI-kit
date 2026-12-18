import '../../styles/components/badge.css'

function Badge({
  variant = 'primary',
  size = 'medium',
  className = '',
  children,
  ...props
}) {
  const classes = ['badge', `badge--${variant}`, `badge--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  )
}

export default Badge
