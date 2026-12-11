import { LuArrowDown } from 'react-icons/lu'
import Button from '../ui/Button'
import { useTypewriter } from '../../hooks/useTypewriter'
import { profile } from '../../data/profile'
import codingIllustration from '../../assets/coding.png'
import styles from './Intro.module.css'

export default function Intro() {
  const typedRole = useTypewriter(profile.roles)

  return (
    <section id="intro" className={styles.intro} aria-labelledby="intro-title">
      <div className={styles.content}>
        <p className={styles.greeting}>{profile.greeting}</p>
        <h1 id="intro-title" className={styles.name}>
          {profile.name}
        </h1>

        {/* Screen readers get the full text; the animated copy is decorative. */}
        <p className={styles.role}>
          <span className="sr-only">{profile.rolesLabel}</span>
          <span aria-hidden="true">
            {typedRole}
            <span className={styles.cursor} />
          </span>
        </p>

        <p className={styles.summary}>{profile.summary}</p>

        <div className={styles.actions}>
          <Button href="#contact">Contact me</Button>
          <Button href="#portfolio">Portfolio</Button>
        </div>
      </div>

      <div className={styles.visual}>
        {/* Narrow screens get the illustration instead of the photo. */}
        <picture>
          <source media="(max-width: 63.99rem)" srcSet={codingIllustration} />
          <img src={profile.photo} alt={profile.name} className={styles.image} />
        </picture>
      </div>

      <a href="#portfolio" className={styles.scrollCue} aria-label="Scroll to portfolio">
        <LuArrowDown aria-hidden="true" />
      </a>
    </section>
  )
}
