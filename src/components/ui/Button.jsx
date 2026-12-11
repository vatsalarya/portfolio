import styles from './Button.module.css'

/**
 * Renders a link when `href` is given, otherwise a button.
 * (The old code nested a <button> inside an <a>, which is invalid HTML.)
 */
export default function Button({ href, className = '', children, ...props }) {
  const classes = `${styles.button} ${className}`.trim()

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
