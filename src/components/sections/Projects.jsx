import * as Tabs from '@radix-ui/react-tabs'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from './ProjectCard'
import { projectCategories } from '../../data/projects'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section id="portfolio" className={styles.section} aria-labelledby="portfolio-title">
      <SectionHeading id="portfolio-title">Portfolio</SectionHeading>

      {/* Radix Tabs provides the keyboard navigation and ARIA roles for free. */}
      <Tabs.Root defaultValue={projectCategories[0].id} className={styles.tabs}>
        <Tabs.List className={styles.list} aria-label="Project categories">
          {projectCategories.map((category) => (
            <Tabs.Trigger key={category.id} value={category.id} className={styles.trigger}>
              {category.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {projectCategories.map((category) => (
          <Tabs.Content key={category.id} value={category.id} className={styles.panel}>
            <ul className={styles.grid}>
              {category.projects.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  )
}
