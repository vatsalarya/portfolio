import { LuDownload, LuMail, LuMenu, LuPhone, LuX } from 'react-icons/lu'
import Button from '../ui/Button'
import { profile } from '../../data/profile'
import styles from './Header.module.css'

export default function Header({ navOpen, onToggleNav }) {
  const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumePath}`
  const phoneHref = `tel:${profile.phone.replace(/\s/g, '')}`

  return (
    <header className={styles.header}>
      <div className={styles.start}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onToggleNav}
          aria-expanded={navOpen}
          aria-controls="site-nav"
          aria-label="Navigation menu"
        >
          {navOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>

        <Button href={resumeUrl} download className={styles.resume}>
          <LuDownload aria-hidden="true" />
          Resume
        </Button>
      </div>

      <ul className={styles.contact}>
        <li>
          <a href={phoneHref}>
            <LuPhone aria-hidden="true" />
            {profile.phone}
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`}>
            <LuMail aria-hidden="true" />
            {profile.email}
          </a>
        </li>
      </ul>
    </header>
  )
}
