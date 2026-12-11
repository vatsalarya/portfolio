import SectionHeading from '../ui/SectionHeading'
import { skills } from '../../data/skills'
import styles from './Skills.module.css'

const MAX_LEVEL = 5

function SkillLevel({ level }) {
  return (
    <div className={styles.level}>
      <span>Level</span>
      <span role="img" aria-label={`${level} out of ${MAX_LEVEL}`} className={styles.dots}>
        {Array.from({ length: MAX_LEVEL }, (_, index) => (
          <span key={index} className={styles.dot} data-filled={index < level} />
        ))}
      </span>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <SectionHeading id="skills-title">Skills</SectionHeading>

      <ul className={styles.grid}>
        {skills.map((skill) => (
          <li key={skill.id} className={styles.card} data-featured={skill.featured ?? false}>
            <h3 className="sr-only">{skill.name}</h3>
            <div className={styles.logo}>
              <img src={skill.logo} alt={`${skill.name} logo`} loading="lazy" decoding="async" />
            </div>
            <p className={styles.description}>{skill.description}</p>
            <SkillLevel level={skill.level} />
          </li>
        ))}
      </ul>
    </section>
  )
}
