import styles from './ProjectCard.module.css'

export default function ProjectCard({ project }) {
  return (
    <figure className={styles.card}>
      <img
        src={project.img}
        alt={`Screenshot of ${project.title}`}
        className={styles.image}
        loading="lazy"
        decoding="async"
      />
      <figcaption className={styles.caption}>{project.title}</figcaption>
    </figure>
  )
}
