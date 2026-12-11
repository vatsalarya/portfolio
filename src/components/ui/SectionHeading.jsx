import styles from './SectionHeading.module.css'

export default function SectionHeading({ id, children }) {
  return (
    <h2 id={id} className={styles.heading}>
      {children}
    </h2>
  )
}
