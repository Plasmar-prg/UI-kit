import '../../styles/components/card.css'

function Card({
  variant = 'default',
  padding = 'medium',
  hoverable = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'card',
    `card--${variant}`,
    `card--padding-${padding}`,
    hoverable ? 'card--hoverable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card
