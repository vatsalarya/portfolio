import { useEffect } from 'react'
import { LuMoon, LuSun } from 'react-icons/lu'
import { sectionLinks, socialLinks } from '../../data/navigation'
import styles from './SideNav.module.css'

function NavLink({ link, external = false, onNavigate }) {
  const Icon = link.icon
  // Opening in a new tab needs rel="noopener noreferrer" for safety.
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <li>
      <a href={link.href} className={styles.item} onClick={onNavigate} {...externalProps}>
        <Icon className={styles.icon} aria-hidden="true" />
        <span className={styles.label}>{link.label}</span>
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    </li>
  )
}

export default function SideNav({ open, onClose, theme, onToggleTheme }) {
  // Escape closes the menu, matching how other overlays behave.
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const ThemeIcon = theme === 'dark' ? LuSun : LuMoon

  return (
    <>
      <nav id="site-nav" className={styles.nav} data-open={open} aria-label="Main">
        <button type="button" className={`${styles.item} ${styles.themeToggle}`} onClick={onToggleTheme}>
          <ThemeIcon className={styles.icon} aria-hidden="true" />
          <span className={styles.label}>{nextTheme === 'light' ? 'Light theme' : 'Dark theme'}</span>
        </button>

        <ul className={styles.group}>
          {sectionLinks.map((link) => (
            <NavLink key={link.id} link={link} onNavigate={onClose} />
          ))}
        </ul>

        <ul className={styles.group}>
          {socialLinks.map((link) => (
            <NavLink key={link.id} link={link} external onNavigate={onClose} />
          ))}
        </ul>
      </nav>

      {/* Dims the page behind the drawer on small screens; click to close. */}
      {open && <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />}
    </>
  )
}
